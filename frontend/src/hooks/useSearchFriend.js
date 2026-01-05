import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import axiosInstance from "../Helpers/axiosInstance";

function useSearchFriend({ query }) {
  const [friendList, setFriendList] = useState([]);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const res = await axiosInstance.get(`/auth/user/search?query=${query}`);
        setFriendList(res.data.data);
      } catch (error) {
        toast.error(error?.response?.data?.message || error.message);
      }
    };

    if (query) fetchFriends();
    else setFriendList([]);
  }, [query]);

  return friendList;
}

export default useSearchFriend;



{/* 
        <IconButton
          onClick={handleSend}
          sx={{
            bgcolor: "#FF005C",
            color: "white",
            borderRadius: "50%",
            width: { xs: 36, sm: 40 },
            height: { xs: 36, sm: 40 },
            "&:hover": { transform: "scale(1.1)", bgcolor: "#cc004a" },
            transition: "transform 0.2s",
            p: 0,
          }}
        >
          <Send size={isMobile ? 16 : 18} />
        </IconButton> */}
