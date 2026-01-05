import { Box, Typography } from "@mui/material";

import logo from "../assets/talkilogo.png";

export default function ChatWelcome() {
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        p: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        bgcolor: "#F0F3FF",
      }}
    >
      <img src={logo} alt="Talkify Icon" className="w-16 sm:w-20 md:w-24 animate-chatBubblePop" />
      <Typography variant="h6" fontWeight={600} color="#211951" marginTop={2}>
        Welcome to Talkify 👋
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={1}>
        Select a friend from the sidebar to start chatting instantly!
      </Typography>
    </Box>
  );
}
