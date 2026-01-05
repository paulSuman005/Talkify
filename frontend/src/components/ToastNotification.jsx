import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { accessChat, markMessages, setSelectedChat, setSelectedFriend } from "../Redux/Slices/chatSlice";
import { resetUnreadCount } from "../Redux/Slices/contactSlice";


export default function ToastNotification({ message, toastInstance }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userId = useSelector((state) => state.auth.data._id);

  const chat = message.chat;
  const otherUser = chat.members.find((m) => m._id !== userId);

  const handleClick = async () => {
    const res = await dispatch(accessChat({ friendId: otherUser._id })).unwrap();
    console.log("access chat res : ", res);
    dispatch(setSelectedFriend(otherUser));
    dispatch(setSelectedChat(chat));
    dispatch(markMessages(res._id));
    dispatch(resetUnreadCount(otherUser._id));
    navigate("/chat");
    toast.dismiss(toastInstance.id);
  };

  return (
    <div
      onClick={handleClick}
      className={`cursor-pointer ${
        toastInstance.visible ? "animate-enter" : "animate-leave"
      } max-w-xs w-full bg-white dark:bg-gray-900 shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
    >
      <div className="flex-shrink-0 p-2">
        <img
          className="h-10 w-10 rounded-full object-cover"
          src={message.sender?.avatar?.secure_url || "/default-avatar.png"}
          alt={message.sender?.name || "User"}
        />
      </div>
      <div className="flex-1 w-0 p-2">
        <p className="text-sm font-medium text-gray-900 dark:text-white">
          {message.sender?.name}
        </p>
        {message.text && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-300 truncate">
            {message.text}
          </p>
        )}
        {message.media?.type && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-300 truncate">
            {message.media.type}
          </p>
        )}
      </div>
    </div>
  );
}
