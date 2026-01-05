import { Box, CircularProgress, IconButton, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { MdClose, MdMoreVert, MdRefresh } from "react-icons/md";

import MessageMedia from "./MessageMedia";
import MessageText from "./MessageText";
import MessageTime from "./MessageTime";

export default function MessageBubble({ message, isOwn }) {
  const bubbleColor = isOwn ? "#47B5FF" : "#fff";
  const textColor = isOwn ? "#fff" : "#000";

  const showOverlaySpinner = message.isTemp && message.media && ["image", "video"].includes(message.media.type);
  const showSideSpinner = message.isTemp && message.media && message.media.type === "file";
  const showTextSpinner = message.isTemp && !message.media;

  const [translateMsg, setTranslateMsg] = useState("");


  const handleTrans = async () => {
    if (translateMsg) {
      setTranslateMsg("");
      return;
    }
    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${message.text}&langpair=en|bn`);
      const data = await response.json();
      setTranslateMsg(data.responseData.translatedText);
    } catch (err) {
      console.error("Translation Error:", err);
    }
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isOwn ? "flex-end" : "flex-start",
        p: { xs: 0.5, sm: 0.8 },
      }}
    >
      <Box
        sx={{
          position: "relative",
          bgcolor: bubbleColor,
          color: textColor,
          p: { xs: 1, sm: 1.2 },
          borderRadius: isOwn ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
          maxWidth: { xs: "100%", sm: "80%", md: "70%" },
          boxShadow: 2,
          wordWrap: "break-word",
        }}
      >
        {/* Media */}
        <Box sx={{ position: "relative" }}>
          <MessageMedia media={message.media} hasText={!!message.text} />

          {/* Overlay spinner for image/video */}
          {showOverlaySpinner && (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "rgba(0, 0, 0, 0.3)",
                borderRadius: "50%",
                p: 1,
              }}
            >
              <CircularProgress size={24} sx={{ color: "#47B5FF" }} />
            </Box>
          )}
        </Box>

        {/* Text */}
        {message.text && (
          <Box sx={{ whiteSpace: "pre-wrap" }}>
            <MessageText text={translateMsg || message.text} />
          </Box>
        )}

        {showSideSpinner && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
            <CircularProgress size={20} sx={{ color: "#15F5BA" }} />
            <IconButton size="small">
              <MdRefresh color="#fff" />
            </IconButton>
            <IconButton size="small">
              <MdClose color="#fff" />
            </IconButton>
          </Box>
        )}

        {/* Time */}
        <Box sx={{ ml: "0.8rem" }}>
          <MessageTime isOwn={isOwn} message={message} showTextSpinner={showTextSpinner} />
        </Box>
        {!message.media &&
          <MdMoreVert color={isOwn ? "#fff" : "#000"} size="1rem" className=" text-center absolute left-0 bottom-2" onClick={handleTrans} />
        }
      </Box>
    </Box>
  );
}
