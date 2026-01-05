import CloseIcon from "@mui/icons-material/Close";
import GroupsSharpIcon from '@mui/icons-material/GroupsSharp';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";

import { timeAgo } from "../utils/helperFun";
import FriendRequestItem from "./FriendRequestItem";

// Dummy backend-like notifications (sorted newest to oldest)
const dummyNotifications = [
  {
    _id: 1,
    type: "FRIEND_REQUEST",
    message: "Amit Sharma sent you a friend request",
    sender: { name: "Amit Sharma" },
    createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 mins ago
  },
  {
    _id: 2,
    type: "FRIEND_REQUEST_ACCEPTED",
    message: "Riya Sen accepted your friend request",
    sender: { name: "Riya Sen" },
    createdAt: new Date(Date.now() - 2 * 3600 * 1000), // 2 hours ago
  },
  {
    _id: 3,
    type: "GROUP_INVITE",
    message: "You were added to Talkify Dev Group",
    createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000), // 2 days ago
  },
  {
    _id: 4,
    type: "SYSTEM",
    message: "Welcome to Talkify! 🎉",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000), // 10 days ago
  },
  {
    _id: 5,
    type: "MESSAGE",
    message: "Priya Mehta sent you a new message",
    sender: { name: "Priya Mehta" },
    createdAt: new Date(Date.now() - 15 * 60 * 1000), // 15 mins ago
  },
  {
    _id: 6,
    type: "FRIEND_REQUEST",
    message: "Rahul Verma sent you a friend request",
    sender: { name: "Rahul Verma" },
    createdAt: new Date(Date.now() - 45 * 60 * 1000), // 45 mins ago
  },
  {
    _id: 7,
    type: "GROUP_INVITE",
    message: "You were added to 'UI/UX Designers' group",
    createdAt: new Date(Date.now() - 5 * 3600 * 1000), // 5 hours ago
  },
  {
    _id: 8,
    type: "FRIEND_REQUEST_ACCEPTED",
    message: "Sourav Das accepted your friend request",
    sender: { name: "Sourav Das" },
    createdAt: new Date(Date.now() - 7 * 3600 * 1000), // 7 hours ago
  },
  {
    _id: 9,
    type: "SYSTEM",
    message: "Your profile picture was updated successfully ✅",
    createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000), // 1 day ago
  },
  {
    _id: 10,
    type: "MESSAGE",
    message: "Sneha Roy sent you a photo",
    sender: { name: "Sneha Roy" },
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000), // 3 days ago
  },
  {
    _id: 11,
    type: "GROUP_INVITE",
    message: "You were added to 'Talkify Beta Testers' group",
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000), // 4 days ago
  },
  {
    _id: 12,
    type: "FRIEND_REQUEST",
    message: "Karan Patel sent you a friend request",
    sender: { name: "Karan Patel" },
    createdAt: new Date(Date.now() - 6 * 24 * 3600 * 1000), // 6 days ago
  },
  {
    _id: 13,
    type: "SYSTEM",
    message: "New version of Talkify is available. Update now! ⚡",
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000), // 8 days ago
  },
  {
    _id: 14,
    type: "MESSAGE",
    message: "Ananya Gupta mentioned you in 'Talkify Developers' group",
    sender: { name: "Ananya Gupta" },
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000), // 9 days ago
  },
  {
    _id: 15,
    type: "SYSTEM",
    message: "Your account security was reviewed successfully 🔒",
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000), // 12 days ago
  }
];

export default function NotificationBar({ open, onClose }) {
  const isMobile = useMediaQuery("(max-width:700px)");

  return (
    <>
      {/* Background overlay (only desktop) */}
      {open && !isMobile && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "black",
            zIndex: 1200,
          }}
          onClick={onClose}
        />
      )}

      {/* Notification Drawer */}
      <Box
        component={motion.div}
        initial={{ x: "100%" }}
        animate={{ x: open ? 0 : "100%" }}
        transition={{ type: "tween", duration: 0.4 }}
        sx={{
          position: "fixed",
          top: 0,
          right: 0,
          width: isMobile ? "100vw" : { xs: "80%", sm: 350 },
          height: "100vh",
          bgcolor: "white",
          zIndex: 1300,
          boxShadow: isMobile ? "none" : "-2px 0 10px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            borderBottom: "1px solid #eee",
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            Notifications
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Notification List */}
        <List sx={{ flex: 1, overflowY: "auto", p: 2 }}>
          {dummyNotifications.map((notif) => (
            <Box key={notif._id}>
              {notif.type === "FRIEND_REQUEST" ? (
                <FriendRequestItem notifyReq={notif || {}} />
              ) : (notif.type === "FRIEND_REQUEST_ACCEPTED" || notif.type === 'GROUP_INVITE') ? (
                <ListItem alignItems="center" sx={{ py: 1.5 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      alt={notif.sender?.name}
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        notif.sender?.name || "User"
                      )}&background=random`}
                      sx={{ width: 52, height: 52 }}
                    />
                    {/* {notif.type === 'GROUP_INVITE' && */}
                    <Box sx={{
                      position: 'absolute', bottom: 12, left: 50, zIndex: 10, bgcolor: '#FF005C', height: 25, width: 25,
                      display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%'
                    }}
                    >
                      {(notif.type === 'GROUP_INVITE') ?
                        (<GroupsSharpIcon sx={{
                          height: 18,
                          color: '#FFFAFA'
                        }} />) : (
                          <PersonSharpIcon sx={{
                            height: 18,
                            color: '#FFFAFA'
                          }} />
                        )
                      }
                    </Box>
                    {/* } */}
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500, pt: 1 }}>
                        {notif.message}
                      </Typography>
                      {/* <Typography variant="caption" sx={{ color: "#777" }}>
                        {timeAgo(notif.createdAt)}
                      </Typography> */}
                    </Box>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -4,
                        right: 10
                      }}
                    >
                      <Typography variant="caption" sx={{ color: "#777" }}>
                        {timeAgo(notif.createdAt)}
                      </Typography>
                    </Box>
                  </Box>
                </ListItem>
              ) : (
                <Box alignItems="flex-start" sx={{ p: "1rem 0.8rem", position: 'relative' }}>
                  <Typography variant="body2" fontWeight="medium">
                    {notif.message}
                  </Typography>
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -4,
                      right: 10
                    }}
                  >
                    <Typography variant="caption" sx={{ color: "#777" }}>
                      {timeAgo(notif.createdAt)}
                    </Typography>
                  </Box>
                </Box>
              )}
              <Divider />
            </Box>
          ))}
        </List>
      </Box>
    </>
  );
}
