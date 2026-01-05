import {
  Avatar,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";

export default function FriendProfile({ open, onClose, friend }) {
  if (!friend) return null;
  // console.log("friend profile : ", friend);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          bgcolor: "#DFF6FF",
        },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "#FF005C",
          color: "white",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        {friend.name}'s Profile
      </DialogTitle>

      <DialogContent sx={{ p: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Avatar
              src={friend.avatar?.secure_url}
              alt={friend.name}
              sx={{
                width: 120,
                height: 120,
                border: "4px solid white",
                boxShadow: 3,
                mt: "1rem"
              }}
            />
          </motion.div>

          <Typography variant="h6" fontWeight="bold" color="#06283D">
            {friend.name}
          </Typography>
          <Typography variant="body1" color="#1363DF">
            <span color="#FF005C">@</span>{friend.username}
          </Typography>

          <Divider sx={{ width: "100%", my: 2 }} />

          <Typography variant="body2" color="#06283D" textAlign="center">
            {friend.bio || "No bio available."}
          </Typography>

          <Box sx={{ mt: 2 }}>
            <Typography
              variant="body2"
              color={friend.isOnline ? "#15F5BA" : "text.secondary"}
            >
              {friend.isOnline ? "Online" : "Offline"}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
