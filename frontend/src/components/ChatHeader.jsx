import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { FaArrowLeft, FaEllipsisV, FaPhone, FaVideo } from "react-icons/fa";
import { useSelector } from "react-redux";

import formatLastSeen from "../Helpers/formatLastSeen";
import FriendProfile from "../Pages/FriendProfile";
import { getSelectedFriend } from "../utils/selector";

export default function ChatHeader({ onBack }) {

  const friend = useSelector(getSelectedFriend);

  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const lastSeen = friend.lastSeen;
  const formatedLastSeen = formatLastSeen(lastSeen);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const [showProfile, setShowProfile] = useState(false);

  const handleProfileClick = () => {
    setShowProfile(true);
    handleMenuClose();
  };

  console.log('chat header friend : ', friend);


  const truncatedName = friend.name.length > 15 ? `${friend.name.slice(0, 15)}...` : friend.name;

  return (
    <AppBar position="sticky" sx={{ bgcolor: "white", color: "#211951", boxShadow: 3, borderTop: "2px solid rgba(0, 0, 0, 0.1)", p: 0 }}>
      <Toolbar sx={{ justifyContent: "space-between", p: 0 }}>
        {/* Left section */}
        <Box sx={{ display: "flex", alignItems: "center" }} >
          {onBack && (
            <IconButton onClick={onBack} aria-label="back" sx={{ mr: 0.4 }}>
              <FaArrowLeft className="text-base sm:text-lg" />
            </IconButton>
          )}

          {/* Avatar with green dot if online */}
          <Box sx={{ position: "relative" }}>
            <Avatar src={friend.avatar.secure_url} sx={{ width: isMobile ? 36 : isTablet ? 36 : 40, height: isMobile ? 36 : isTablet ? 36 : 40 }} />
            {friend.isOnline && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 12,
                  height: 12,
                  bgcolor: "#15F5BA",
                  border: "2px solid white",
                  borderRadius: "50%",
                }}
              />
            )}
          </Box>

          {/* Name and last seen */}
          <Box sx={{ display: "flex", flexDirection: "column", ml: 1, minWidth: 0 }}>
            <Typography variant={isMobile ? "body2" : isTablet ? "body1" : "subtitle1"} fontWeight={600} noWrap>
              {truncatedName}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: friend.isOnline ? (friend.isTyping ? "#15F5BA" : "#ff1744") : "text.secondary" }}
              noWrap
            >
              {
                !friend.isOnline
                  ? (formatedLastSeen ? formatedLastSeen : "Offline")
                  : friend.isRecording ? "recording..." : friend.isTyping ? "typing..." : "Online"
              }
            </Typography>
          </Box>
        </Box>

        {/* Right section icons */}
        <Box sx={{ display: "flex", gap: isMobile ? 0.5 : isTablet ? 1.5 : 2 }}>
          {/* <Tooltip title="Voice Call">
              <IconButton aria-label="voice call" onClick={handleVoiceCall}>
                <FaPhone size={isMobile ? 18 : isTablet ? 20 : 22}/>
              </IconButton>
            </Tooltip>
            <Tooltip title="Video Call">
              <IconButton aria-label="video call" onClick={handleVideoCall}>
                <FaVideo size={isMobile ? 20 : isTablet ? 22 : 24} />
              </IconButton>
            </Tooltip> */}
          <Tooltip title="More">
            <IconButton onClick={handleMenuClick} aria-label="more options" aria-haspopup="true" aria-controls="more-menu">
              <FaEllipsisV size={isMobile ? 18 : isTablet ? 20 : 22} />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      {/* More Options Menu */}
      <Menu
        id="more-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleProfileClick}>Profile</MenuItem>
        <MenuItem onClick={handleMenuClose}>Blocked</MenuItem>
      </Menu>

      <FriendProfile
        open={showProfile}
        onClose={() => setShowProfile(false)}
        friend={friend}
      />
    </AppBar>
  );
}
