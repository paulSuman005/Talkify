import { createContext, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

import { showMessageNotification } from "../components/ShowMessageNotification";
import { addMessage, updateDeliveredStatus, updateSeenStatus } from "../Redux/Slices/chatSlice";
import { incrementUnreadCount, setOnlineUsers, setRecordingStatus, setTypingStatus, updateLastSeen } from "../Redux/Slices/contactSlice";

const SocketContext = createContext();

export const useSocketContext = () => {
  return useContext(SocketContext);
};

export const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const user = useSelector((state) => state.auth.data);
  const chat = useSelector((state) => state.chat.selectedChat);
  const dispatch = useDispatch();

  const backendUrl = "http://localhost:5001";

  useEffect(() => {
    if (!user || !user?._id) return;

    const socketIo = io(backendUrl, {
      auth: { userId: user._id },
      withCredentials: true,
    });

    setSocket(socketIo);

    socketIo.on("connect", () => {
      console.log("User connected to socket: ", socketIo.id);
    });

    socketIo.on("get-online-users", (onlineUserIds) => {
      console.log("Online users:", onlineUserIds);
      dispatch(setOnlineUsers(onlineUserIds));
    });

    socketIo.on("userTyping", ({ userId }) => {
      // console.log("getting typing call : ", userId);
      dispatch(setTypingStatus({ userId, isTyping: true }));
    });

    socketIo.on("userStopTyping", ({ userId }) => {
      // console.log("getting stoptyping call from : ", userId);
      dispatch(setTypingStatus({ userId, isTyping: false }));
    });

    socketIo.on("userStartRecording", ({ userId }) => {
      // console.log("getting typing call : ", userId);
      dispatch(setRecordingStatus({ userId, isRecording: true }));
    });

    socketIo.on("userStopRecording", ({ userId }) => {
      // console.log("getting typing call : ", userId);
      dispatch(setRecordingStatus({ userId, isRecording: false }));
    });

    // when message is received for current chat room
    socketIo.on("message received", (message) => {
      console.log("Received message for current chat room:", message);
      dispatch(addMessage(message));
    });

    // when message is received for other chat rooms (notification)
    socketIo.on("newMessageNotification", ({ chatId, message }) => {
      console.log(`Notification for chatId ${chatId}:`, message);
      const friend = message.chat.members.find(m => m._id !== user._id);
      if (friend) {
        dispatch(incrementUnreadCount(friend._id));
      }
      showMessageNotification(message);

    });

    socketIo.on("messageSeen", ({ messageIds, seenBy }) => {
      console.log("Message seen in chat:", messageIds, "by:", seenBy);

      dispatch(updateSeenStatus({ messageIds, seenBy }));
    });

    socketIo.on("messageDelivered", ({ messageId, deliveredTo }) => {
      if (messageId && deliveredTo) {
        dispatch(updateDeliveredStatus({
          messageIds: [messageId],
          deliveredTo,
        }));
      }
    });

    socketIo.on("messagesDelivered", ({ messageIds, deliveredTo }) => {
      if (messageIds?.length && deliveredTo) {
        dispatch(updateDeliveredStatus({
          messageIds,
          deliveredTo,
        }));
      }
    });

    socketIo.on("lastSeenUpdated", ({userId, lastSeen}) => {
      dispatch(updateLastSeen({friendId: userId, lastSeen}));
    })

    return () => {
      socketIo.close();
      setSocket(null);
    };
  }, [user, dispatch]);

  useEffect(() => {
    if(!socket || !socket.connected) return;
    if(chat){
      socket.emit("activeChat", chat._id);
    }
    else{
      socket.emit("activeChat", null);
    }
  }, [socket, chat])


  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
