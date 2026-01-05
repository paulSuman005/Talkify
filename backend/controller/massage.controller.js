import Message from "../model/message.schema.js";
import Chat from "../model/chat.schema.js";
import { io } from "../server.js";
import AppError from "../utils/error.js";
import imagekit from "../utils/imagekit.js";
import * as mm from "music-metadata";
import fs from 'fs/promises';

export const sendMessage = async (req, res, next) => {
  try {
    const { text, waveform } = req.body;
    const { chatId } = req.params;
    const userId = req.user.id;

    console.log("text:", text);
    console.log("chatId:", chatId);

    if (!chatId || (!text?.trim() && !req.file)) {
      return next(new AppError("Message content is required!", 400));
    }

    let media;

    if (req.file) {
      try {
        const mime = req.file.mimetype;

        let mediaType = "file";
        if (mime.startsWith("image/")) mediaType = "image";
        else if (mime.startsWith("video/")) mediaType = "video";
        else if (mime.startsWith("audio/")) mediaType = "audio";

        let duration;
        if (mediaType === "audio") {
          const metadata = await mm.parseFile(req.file.path);
          duration = Math.round(metadata.format.duration || 0);
        }

        const fileBuffer = await fs.readFile(req.file.path);

        const uploaded = await imagekit.upload({
          file: fileBuffer,
          fileName: req.file.originalname,
          folder: "/talkify",
        });

        console.log("uploaded : ", uploaded);

        await fs.rm(req.file.path);

        // media = {
        //   url: uploaded.url,
        //   type: mediaType,
        // };

        media = {
          url: uploaded.url,
          type: mediaType,
          size: req.file.size,       // bytes
          mimeType: req.file.mimetype,
        };

        if (mediaType === "audio") {
          media.duration = duration;

          // Voice message only
          if (waveform) {
            media.waveform = JSON.parse(waveform);
          }
        }

        console.log("Uploaded media:", media);
      } catch (error) {
        console.error("Media upload error:", error);
        return next(new AppError("File upload failed: " + error.message, 500));
      }
    }

    // const newMessage = await Message.create({
    //   chat: chatId,
    //   sender: userId,
    //   text,
    //   media,
    // });

    const messageData = {
      chat: chatId,
      sender: userId,
    };

    if (text?.trim()) {
      messageData.text = text.trim();
    }

    if (media) {
      messageData.media = media;
    }

    const newMessage = await Message.create(messageData);

    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: {
        text: text || (media ? `${media.type.toLowerCase()}` : ""),
        sender: {
          _id: userId,
          username: req.user.username,
        },
        createdAt: newMessage.createdAt,
      },
    });


    const populatedMessage = await Message.findById(newMessage._id)
      .populate("sender", "name avatar")
      .populate({
        path: "chat",
        populate: {
          path: "members",
          select: "name avatar",
        },
      });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: populatedMessage,
    });

  } catch (error) {
    console.error("SendMessage Error:", error);
    next(new AppError("Something went wrong", 500));
  }
};


export const getMessages = async (req, res, next) => {

  try {
    const { chatId } = req.params;
    const userId = req.user.id;

    if (!chatId) {
      return next(new AppError("chatId is required !"));
    }

    const messages = await Message.find({ chat: chatId })
      .populate("sender", 'name avatar email')
      .populate("chat");

    console.log("messages : ", messages);
    res.status(200).json({
      success: true,
      messages: messages
    })
  } catch (error) {
    next(new AppError(error.message, 500));
  }

}

export const markSeenMessages = async (req, res, next) => {
  try {
    const { chatId } = req.body;
    const userId = req.user.id;

    const unseenMessages = await Message.find({
      chat: chatId,
      sender: { $ne: userId },
      seenBy: { $ne: userId },
    }).select("_id sender");

    console.log("unseen messages : ", unseenMessages);

    if (unseenMessages.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No unseen messages to mark",
      });
    }

    const messageIds = unseenMessages.map((msg) => msg._id);

    await Message.updateMany(
      { _id: { $in: messageIds } },
      { $addToSet: { seenBy: userId } }
    );

    const uniqueSenders = [
      ...new Set(unseenMessages.map((msg) => msg.sender.toString())),
    ];

    uniqueSenders.forEach((senderId) => {
      io.to(senderId).emit("messageSeen", {
        messageIds,
        seenBy: userId,
      });
    });

    return res.status(200).json({
      success: true,
      message: "Messages marked as seen successfully",
    });
  } catch (error) {
    next(new AppError(error.message || "Failed to mark messages", 500));
  }
};

