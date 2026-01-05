import { Box, useMediaQuery } from "@mui/material";
import { Theme } from "emoji-picker-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ChatContent from "../components/ChatContent";
import ChatNav from "../components/ChatNav";
import NotificationBar from "../components/NotificationBar";
import Sidebar from "../components/Sidebar";
import { useSocketContext } from "../Context/SocketContext";
import { setSelectedChat, setSelectedFriend } from "../Redux/Slices/chatSlice";



export default function ChatLayout() {
  const selectedFriend = useSelector((state) => state.chat.selectedFriend);
  const chatId = useSelector((state) => state.chat.chatId);
  const { socket } = useSocketContext();
  const isMobile = useMediaQuery("(max-width:700px)");
  const dispatch = useDispatch();
  const NAV_HEIGHT = isMobile ? 56 : 64;

  const [showNotifications, setShowNotifications] = useState(false);

  const handleBack = () => {
    dispatch(setSelectedFriend(null));
    dispatch(setSelectedChat(null));
  };


  useEffect(() => {
    if (!socket || !socket.connected || !chatId) return;

    socket.emit("joinConversation", chatId);

    return () => {
      socket.emit("leaveChat", chatId);
    };
  }, [chatId, socket, selectedFriend]);


  return (
    <Box sx={{ height: "100vh", overflow: "hidden" }}>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: NAV_HEIGHT,
          zIndex: 1000,
          bgcolor: "white",
        }}
      >
        <ChatNav onOpenNotifications={() => setShowNotifications(true)} />
      </Box>

      <Box
        sx={{
          display: "flex",
          height: `calc(100vh - ${NAV_HEIGHT}px)`,
          marginTop: `${NAV_HEIGHT}px`,
          bgcolor: "#F0F3FF",
          overflow: "hidden",
        }}
      >
        {(!isMobile || !selectedFriend) && (
          <Box
            sx={{
              width: isMobile ? "100%" : { sm: 250, md: 350 },
              flexShrink: 0,
              borderRight: isMobile ? "none" : "1px solid #ccc",
              bgcolor: "#F0F3FF",
              overflow: "hidden",
            }}
          >
            <Sidebar />
          </Box>
        )}

        {(!isMobile || selectedFriend) && (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
            }}
          >
            <ChatContent
              onBack={isMobile ? handleBack : null}
            />
          </Box>
        )}
      </Box>
      <NotificationBar
        open={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </Box>
  );
}
