import AudiotrackIcon from "@mui/icons-material/Audiotrack";
import ImageIcon from "@mui/icons-material/Image";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import VideocamIcon from "@mui/icons-material/Videocam";
import {
  Avatar,
  Box,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { memo, useCallback } from "react";
import { shallowEqual,useDispatch, useSelector } from "react-redux";

import { accessChat, markMessages, setSelectedFriend } from "../Redux/Slices/chatSlice";
import { resetUnreadCount } from "../Redux/Slices/contactSlice";

const formatTime = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const getMediaIcon = (type) => {
  switch (type) {
    case "image":
      return <ImageIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />;
    case "video":
      return <VideocamIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />;
    case "audio":
      return <AudiotrackIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />;
    case "file":
      return <InsertDriveFileIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />;
    default:
      return null;
  }
};

function FriendItem({ friend }) {
  const dispatch = useDispatch();
  const currentSelectedFriendId = useSelector(
    (state) => state.chat.selectedFriend?._id,
    shallowEqual
  );

  const handleSelectFriend = useCallback(async () => {
    if (currentSelectedFriendId === friend._id) return;
    const res = await dispatch(accessChat({ friendId: friend._id })).unwrap();
    console.log("access chat res : ", res);
    dispatch(setSelectedFriend(friend));
    if(friend.unreadCount > 0){
      dispatch(markMessages(res._id));
      dispatch(resetUnreadCount(friend._id));
    }
  }, [currentSelectedFriendId, friend, dispatch]);

  const lastMessage = friend.lastMessage;
  const isMedia = lastMessage?.media?.type;
  const messageTime = formatTime(lastMessage?.createdAt);

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={handleSelectFriend}
        selected={currentSelectedFriendId === friend._id}
        sx={{ position: "relative", alignItems: "flex-start", py: 1.2 }}
      >
        {/* Avatar */}
        <Box sx={{ position: "relative", mr: 1 }}>
          <Avatar
            src={friend.avatar?.secure_url}
            alt={friend.name}
            sx={{ border: "2px solid #FF005C" }}
          />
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

        {/* Name + time */}
        <ListItemText
          primary={
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                {friend.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.75rem" }}
              >
                {messageTime}
              </Typography>
            </Box>
          }
          secondary={
            <Typography
              variant="body2"
              color={friend.isTyping ? "#15F5BA" : "text.secondary"}
              noWrap
              sx={{ display: "flex", alignItems: "center" }}
            >
              {friend.isRecording ? "Recording..." : friend.isTyping
                ? "typing..."
                : isMedia
                ? <>
                    {getMediaIcon(isMedia)}
                    {isMedia.charAt(0).toUpperCase() + isMedia.slice(1)}
                  </>
                : lastMessage?.text?.length > 20
                ? `${lastMessage.text.slice(0, 18)}...`
                : lastMessage?.text || "No recent messages"}
            </Typography>
          }
        />

        {/* Unread Badge */}
        {friend.unreadCount > 0 && (
          <Box
            sx={{
              position: "absolute",
              bottom: 8,
              right: 12,
              bgcolor: "#ff1744",
              color: "#fff",
              width: 20,
              height: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            {friend.unreadCount}
          </Box>
        )}
      </ListItemButton>
    </ListItem>
  );
}

export default memo(FriendItem);
