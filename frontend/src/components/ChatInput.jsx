import {
  Box,
  IconButton,
  InputBase,
  Popover,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import EmojiPicker from "emoji-picker-react";
import { useRef, useState } from "react";
import { BsEmojiSmile, BsMicFill } from "react-icons/bs";
import { FaPaperclip } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { MdClose } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

import { useSocketContext } from "../Context/SocketContext";
import { addTempMessage, sendMessage } from "../Redux/Slices/chatSlice";
import VoiceRecording from "./VoiceRecording";


export default function ChatInput() {
  const dispatch = useDispatch();
  const chatId = useSelector((state) => state.chat.selectedChat._id);
  const friendId = useSelector((state) => state.chat.selectedFriend._id);
  const userId = useSelector((state) => state.auth.data._id);
  const { socket } = useSocketContext();
  const [message, setMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [isSendVoice, setIsSendVoice] = useState(false);
  const [audioDuration, setAudioDuration] = useState(null);


  const typing = useRef(false);
  const typingTimeout = useRef(null);

  const fileInputRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSendMessage = async () => {
    if (!message.trim() && !selectedFile) return;

    console.log('sending message...')

    const messageData = new FormData();
    messageData.append("text", message);
    if (selectedFile) {
      messageData.append("media", selectedFile);
    }

    if(audioDuration){
      messageData.append("duration", audioDuration)
    }

    const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const now = new Date().toISOString();

    const isImage = selectedFile?.type?.startsWith("image/");
    const isVideo = selectedFile?.type?.startsWith("video/");

    const tempMessage = {
      _id: tempId,
      tempId,
      chat: chatId,
      sender: { _id: userId },
      text: message,
      createdAt: now,
      isTemp: true,
      uploadProgress: selectedFile ? 0 : undefined,
    };

    if (selectedFile) {
      tempMessage.media = {
        type: isImage ? "image" : isVideo ? "video" : "file",
        url: previewFile,
      };
    }

    dispatch(addTempMessage(tempMessage));

    setMessage("");
    setPreviewFile(null);
    setSelectedFile(null);

    try {
      const res = await dispatch(sendMessage({ chatId, data: messageData, tempId, }));

      socket.emit("newMessage", res.payload);

      socket.emit("stopTyping", friendId);
      typing.current = false;
      clearTimeout(typingTimeout.current);
    } catch (err) {
      console.error("Send failed:", err);
    }
  };

  const handleTyping = () => {
    if (!typing.current) {
      typing.current = true;
      socket.emit("typing", friendId);
    }

    if (typingTimeout.current) clearTimeout(typingTimeout.current);

    typingTimeout.current = setTimeout(() => {
      typing.current = false;
      socket.emit("stopTyping", friendId);
    }, 2000);
  };

  const handleEmojiClick = (emoji) => {
    setMessage((prev) => prev + emoji.emoji);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (previewFile) URL.revokeObjectURL(previewFile);

    const previewUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewFile(previewUrl);

    if (file.type.startsWith("audio/")) {
      const audio = new Audio(previewUrl);

      audio.onloadedmetadata = () => {
        setAudioDuration(audio.duration);
      };

      audio.onerror = () => {
        setAudioDuration(null);
      };
    } else {
      setAudioDuration(null);
    }
  };

  const handleChange = (e) => {
    handleTyping();
    setMessage(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleRemoveFile = () => {
    if (previewFile) URL.revokeObjectURL(previewFile);

    setSelectedFile(null);
    setPreviewFile(null);
    setAudioDuration(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        bottom: 0,
        width: "100%",
        bgcolor: "#f0f2f5",
        px: { xs: "6px", sm: "8px", md: "16px" },
        py: { xs: "6px", sm: "8px" },
        display: "flex",
        alignItems: "center",
        gap: { xs: 0.5, sm: 1 },
        borderTop: "1px solid #e9edef",
        overflow: "hidden"
      }}
    >

      <Popover
        open={showEmojiPicker}
        onClose={() => setShowEmojiPicker(false)}
        anchorEl={emojiButtonRef.current}
        anchorOrigin={{ vertical: "top", horizontal: "left" }}
        transformOrigin={{ vertical: "bottom", horizontal: "left" }}
        sx={{
          "& .MuiPopover-paper": {
            position: "fixed",
            bottom: { xs: "60px", sm: "70px" },
            left: { xs: "10px", sm: "20px" },
            maxWidth: { xs: "calc(100% - 20px)", sm: "350px" },
            borderRadius: 2,
          },
        }}
      >
        <EmojiPicker
          onEmojiClick={handleEmojiClick}
          width="100%"
          height={isMobile ? 350 : 400}
          previewConfig={{ showPreview: false }}
          skinTonesDisabled
          searchDisabled={isMobile}
        />
      </Popover>

      {isRecording ? (
        <VoiceRecording
          isRecording={isRecording}
          setIsRecording={setIsRecording}
          onSend={isSendVoice}
          setIsSendVoice={setIsSendVoice}
        />
      ) : (
        <>
          <Box
            sx={{
              position: "relative",
              flex: 1,
              bgcolor: "white",
              borderRadius: "8px",
              border: "1px solid #e9edef",
              display: "flex",
              alignItems: "center",
              px: { xs: "36px", md: "40px" },
              minHeight: selectedFile ? 80 : undefined,
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {selectedFile && (
              <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: 1, mb: 0.5, mt: 0.5, px: 1, flexWrap: { xs: "wrap", sm: "wrap", md: "nowrap" } }}>

                {selectedFile.type.startsWith("image/") && (
                  <img src={previewFile} alt="preview" style={{ height: 50, width: 50, objectFit: "cover", borderRadius: 4 }} />
                )}

                {selectedFile.type.startsWith("video/") && (
                  <video src={previewFile} style={{ height: 50, width: 50, borderRadius: 4 }} muted />
                )}

                {selectedFile.type.startsWith("audio/") && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <audio src={previewFile} controls style={{ height: 36 }} />
                    {audioDuration && (
                      <span style={{ fontSize: 12, color: "#54656f" }}>
                        {Math.round(audioDuration)}s
                      </span>
                    )}
                  </Box>
                )}

                <IconButton size="small" onClick={handleRemoveFile}>
                  <MdClose fontSize={18} />
                </IconButton>
              </Box>
            )}

            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
              }}
            >
              <IconButton
                ref={emojiButtonRef}
                onClick={() => setShowEmojiPicker((prev) => !prev)}
                sx={{
                  position: "absolute",
                  left: 4,
                  color: "#54656f",
                  padding: "6px",
                }}
              >
                <BsEmojiSmile size={isMobile ? 18 : 20} />
              </IconButton>

              <InputBase
                value={message}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Type a message"
                multiline
                maxRows={4}
                fullWidth
                sx={{
                  flex: 1,
                  fontSize: { xs: "14px", md: "17px" },
                  "& .MuiInputBase-input": {
                    padding: "8px 0",
                    maxHeight: "100px",
                    overflowY: "auto",
                    paddingLeft: "28px",
                    paddingRight: "28px",
                  },
                }}
              />

              <IconButton
                component="label"
                sx={{
                  position: "absolute",
                  right: 4,
                  color: "#54656f",
                  padding: "6px",
                }}
              >
                <FaPaperclip size={isMobile ? 18 : 20} />
                <input
                  type="file"
                  hidden
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </IconButton>
            </Box>
          </Box>


        </>
      )}
      <Box sx={{ ml: "auto", display: "flex", alignItems: "center" }}>
        {isRecording || message.trim() || selectedFile ? (
          <IconButton
            onClick={(isRecording === true) ? () => { setIsSendVoice(true) } : handleSendMessage}
            sx={{
              color: "white",
              bgcolor: "#FF005C",
              "&:hover": { bgcolor: "#cc004a" },
              ml: { xs: 0.5, md: 1 },
              mr: "10px",
              p: { xs: "8px", md: "12px" },
            }}
          >
            <IoSend size={isMobile ? 18 : 20} />
          </IconButton>
        ) : (
          <IconButton
            onClick={() => setIsRecording(true)}
            sx={{
              color: "#54656f",
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.05)" },
              ml: { xs: 0.5, md: 1 },
              mr: "10px",
              p: { xs: "8px", md: "12px" },
            }}
          >
            <BsMicFill size={isMobile ? 20 : 24} color="#FF005C" />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}
