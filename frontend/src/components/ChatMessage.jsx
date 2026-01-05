import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { Box, CircularProgress, Fab, Fade, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import { groupMessagesByDate } from "../hooks/useMessageLabel";
import ChatWelcome from "./ChatWelcome";
import MessageBubble from "./MessageBubble";
import MessageLoader from "./MessageLoader";
import TypingIndicator from "./TypingIndicator";


export default function ChatMessages({ isTyping }) {
  const scrollBoxRef = useRef(null);
  const messagesEndRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isUserAtBottom, setIsUserAtBottom] = useState(true);

  const friend = useSelector((state) => state.chat.selectedFriend);
  const isLoading = useSelector((state) => state.chat.isLoading);
  const userId = useSelector((state) => state.auth.data._id);
  const messages = useSelector((state) => state.chat.messages);

  const scrollToBottom = (smooth = true) => {
    const el = messagesEndRef.current;
    if (el) {
      el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    }
  };

  useEffect(() => {
    const el = scrollBoxRef.current;
    if (!el) return;

    const handleScroll = () => {
      const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 50;
      setIsUserAtBottom(atBottom);
      setShowScrollButton(!atBottom);
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoading && messages.length > 0 && friend) {
      setTimeout(() => {
        scrollToBottom(false);
      }, 50);
    }
  }, [isLoading, messages.length, friend]);

  useEffect(() => {
    if (friend && messages.length > 0 && isUserAtBottom) {
      scrollToBottom(false);
    }
  }, [friend, messages.length, isUserAtBottom]);

  useEffect(() => {
    if (isTyping && isUserAtBottom) {
      scrollToBottom(true);
    }
  }, [isTyping, isUserAtBottom]);

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        height: "100%",
      }}
    >
      <Box
        ref={scrollBoxRef}
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
          py: 1,
          bgcolor: "#F0F3FF",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {isLoading && messages.length === 0 && <MessageLoader />}

        {friend ? (
          messages.length > 0 ? (
            Object.entries(groupMessagesByDate(messages)).map(
              ([dateLabel, msgs]) => (
                <Box key={dateLabel} sx={{ mb: 1 }}>
                  <Typography
                    variant="caption"
                    align="center"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      mb: 1,
                      color: "gray",
                    }}
                  >
                    {dateLabel}
                  </Typography>
                  {msgs.map((msg, index) => (
                    <MessageBubble
                      key={index}
                      message={msg}
                      isOwn={msg.sender._id === userId}
                    />
                  ))}
                </Box>
              )
            )
          ) : (
            <Typography
              variant="body2"
              align="center"
              sx={{ mt: 2, color: "gray" }}
            >
              No messages yet. Say hi to {friend.name}!
            </Typography>
          )
        ) : (
          <ChatWelcome />
        )}

        {isTyping && (
          <Fade in={isTyping} timeout={200}>
            <Box sx={{ mt: 1, ml: 1 }}>
              <TypingIndicator />
            </Box>
          </Fade>
        )}

        <div ref={messagesEndRef} />
      </Box>

      <Fade in={showScrollButton}>
        <Fab
          size="small"
          color="primary"
          onClick={() => scrollToBottom(true)}
          sx={{
            position: "absolute",
            bottom: 70,
            right: 20,
            zIndex: 10,
            bgcolor: "#47B5FF",
            "&:hover": { bgcolor: "#1363DF" },
          }}
        >
          <ArrowDownwardIcon />
        </Fab>
      </Fade>
    </Box>
  );
}
