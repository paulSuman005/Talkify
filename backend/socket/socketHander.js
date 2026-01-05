import Chat from "../model/chat.schema.js";
import Message from "../model/message.schema.js";
import User from "../model/user.schema.js";

let onlineUsers = [];
const activeChats = new Map();


const getSocketsForUser = (userId) => {
  return onlineUsers
    .filter((u) => u.userId === userId)
    .map((u) => u.socketId);
};

export const handleSocketConnection = async (io, socket) => {
  const userId = socket.handshake?.auth?.userId;

  if (!userId) {
    socket.disconnect(true);
    return;
  }

  try {
    const chats = await Chat.find({ members: userId }).select("_id");
    const chatIds = chats.map((c) => c._id);

    const undeliveredMessages = await Message.find({
      chat: { $in: chatIds },
      sender: { $ne: userId },
      deliveredTo: { $ne: userId }
    });

    const updatesBySender = {};
    for (const msg of undeliveredMessages) {
      updatesBySender[msg.sender] ||= [];
      updatesBySender[msg.sender].push(msg._id);
    }

    if (undeliveredMessages.length > 0) {
      await Message.updateMany(
        { _id: { $in: undeliveredMessages.map((m) => m._id) } },
        { $addToSet: { deliveredTo: userId } }
      );

      for (const [senderId, messageIds] of Object.entries(updatesBySender)) {
        const senderSockets = getSocketsForUser(senderId);
        for (const socketId of senderSockets) {
          io.to(socketId).emit("messagesDelivered", {
            messageIds,
            deliveredTo: userId
          });
        }
      }
    }

    socket.join(userId);

    const isAlreadyOnline = onlineUsers.some(
      (u) => u.userId === userId && u.socketId === socket.id
    );

    if (!isAlreadyOnline) {
      onlineUsers.push({ userId, socketId: socket.id });
    }

    socket.emit("connected");

    const uniqueOnlineUserIds = [...new Set(onlineUsers.map((u) => u.userId))];
    io.emit("get-online-users", uniqueOnlineUserIds);

    const handleTypingEvent = (eventName, friendId) => {
      if (friendId === userId) return;
      const friendSockets = getSocketsForUser(friendId);
      friendSockets.forEach((socketId) => {
        io.to(socketId).emit(eventName, { userId });
      });
    };

    socket.on("typing", (friendId) => {
      handleTypingEvent("userTyping", friendId);
    });

    socket.on("stopTyping", (friendId) => {
      handleTypingEvent("userStopTyping", friendId);
    });

    socket.on('start-recording', ({friendId}) => {
      handleTypingEvent("userStartRecording", friendId);
    })

    socket.on('stop-recording', ({friendId}) => {
      handleTypingEvent("userStopRecording", friendId);
    })

    socket.on("activeChat", (chatId) => {
      if (chatId) {
        activeChats.set(socket.id, chatId);
      } else {
        activeChats.delete(socket.id);
      }
    });

    socket.on("joinConversation", (chatId) => {
      socket.join(chatId);
      console.log(`User ${userId} joined chat room: ${chatId}`);
    });

    socket.on("leaveChat", (chatId) => {
      socket.leave(chatId);
      console.log(`User ${userId} left chat room: ${chatId}`);
    });

    socket.on("newMessage", async (message) => {
      const chat = message.chat;
      if (!chat || !chat._id || !chat.members) return;

      for (const user of chat.members) {
        if (user._id === message.sender._id) continue;

        const userSockets = getSocketsForUser(user._id);
        if (!userSockets.length) continue;

        try {
          await Message.findByIdAndUpdate(message._id, {
            $addToSet: { deliveredTo: user._id },
          });

          io.to(message.sender._id).emit("messageDelivered", {
            messageId: message._id,
            deliveredTo: user._id,
          });
        } catch (err) {
          console.error("Error updating deliveredTo:", err);
        }

        for (const socketId of userSockets) {
          const activeChatId = activeChats.get(socketId);
          const isInChatRoom = activeChatId === chat._id;

          if (isInChatRoom) {
            io.to(socketId).emit("message received", message);

            try {
              await Message.findByIdAndUpdate(message._id, {
                $addToSet: { seenBy: user._id },
              });

              io.to(message.sender._id).emit("messageSeen", {
                chatId: chat._id,
                messageIds: [message._id],
                seenBy: user._id,
              });
            } catch (err) {
              console.error("Auto-mark seen failed:", err);
            }
          } else {
            io.to(socketId).emit("newMessageNotification", {
              chatId: chat._id,
              message,
            });
          }
        }
      }
    });



    socket.on("disconnect", async () => {
      console.log(`User disconnected: ${socket.id}`);
      onlineUsers = onlineUsers.filter((u) => u.socketId !== socket.id);
      activeChats.delete(socket.id);

      const remainingUserIds = [...new Set(onlineUsers.map((u) => u.userId))];
      io.emit("get-online-users", remainingUserIds);

      
      try {
        const lastSeen = new Date();
        await User.findByIdAndUpdate(userId, { lastSeen: lastSeen });

        const userContacts = await User.findById(userId).select("contacts");

        if (userContacts?.contacts?.length) {
          for (const friendId of userContacts.contacts) {
            const sockets = getSocketsForUser(friendId.toString());

            for (const socketId of sockets) {
              io.to(socketId).emit("lastSeenUpdated", {
                userId,
                lastSeen,
              });
            }
          }
        }
      } catch (err) {
        console.error("Failed to update lastSeen:", err);
      }
    });

  } catch (error) {
    console.error("Error during socket connection setup:", error);
    socket.disconnect(true);
  }
};
