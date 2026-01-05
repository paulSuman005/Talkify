import { Box } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchMessages } from "../Redux/Slices/chatSlice";
import { getSelectedFriend } from "../utils/selector";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatMessages from "./chatMessage";

export default function ChatContent({ onBack }) {
  const dispatch = useDispatch();
  const friend = useSelector(getSelectedFriend);
  const selectedChatId = useSelector((state) => state.chat.selectedChat?._id);


  useEffect(() => {
    if (selectedChatId) {
      dispatch(fetchMessages(selectedChatId));
    }
  }, [selectedChatId, dispatch]);

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        // width: "100%",
        position: "relative",
      }}
    >
      {friend && <ChatHeader onBack={onBack} />}

      <Box sx={{ flex: 1, minHeight: 0 }}>
        <ChatMessages isTyping={(friend && friend.isTyping) ? true : false} />
      </Box>

      {friend && <ChatInput key={friend._id}/>}
    </Box>
  );
}
