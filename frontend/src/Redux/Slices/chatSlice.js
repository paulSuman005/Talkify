import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";

// Thunks
export const fetchMessages = createAsyncThunk("chat/fetchMessages", async (chatId) => {
  try {
    const res = await axiosInstance.get(`/user/messages/getMessages/${chatId}`);
    console.log("fetch messages : ", res.data);
    return res.data.messages;
  } catch (error) {
    toast.error(error.res?.data?.message);
  }
});

export const markMessages = createAsyncThunk("chat/markMessages", async (chatId, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.put("/user/messages/markMessages", { chatId });
    console.log("mark message : ", res.data);
    return res.data;
  } catch (error) {
    console.error("markMessages error:", error?.response?.data?.message);
    return rejectWithValue(error?.response?.data?.message || "Failed to mark messages");
  }}
);

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ chatId, data, tempId }, { dispatch }) => {
    try {
      const res = await axiosInstance.post(`/user/messages/sendMessage/${chatId}`, data, {
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          dispatch(updateTempProgress({ tempId, percent }));
        },
      });

      dispatch(replaceTempMessage({ tempId, realMessage: res.data.data }));
      return res.data.data;
    } catch (error) {
      toast.error(error.res?.data?.message);
    }
  }
);

export const accessChat = createAsyncThunk("chat/accessChat", async (data) => {
  try {
    const res = await axiosInstance.post(`/user/conversations/accessChat`, data);
    console.log("access chat slice : ", res.data._id);
    return res.data;
  } catch (error) {
    toast.error(error.message || "Failed to access chat");
  }
});

// Slice
const chatSlice = createSlice({
  name: "chat",
  initialState: {
    isLoading: false,
    selectedFriend: null,
    selectedChat: null,
    messages: [],
  },
  reducers: {
    setSelectedFriend: (state, action) => {
      state.selectedFriend = action.payload;
      state.messages = [];
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    addTempMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    updateTempProgress: (state, action) => {
      const { tempId, percent } = action.payload;
      const msg = state.messages.find((msg) => msg.tempId === tempId);
      if (msg) {
        msg.uploadProgress = percent;
      }
    },
    replaceTempMessage: (state, action) => {
      const { tempId, realMessage } = action.payload;
      const index = state.messages.findIndex((msg) => msg.tempId === tempId);
      if (index !== -1) {
        const temp = state.messages[index];

        if (temp.media?.url?.startsWith("blob:")) {
          URL.revokeObjectURL(temp.media.url);
        }
        state.messages[index] = { ...realMessage, isTemp: false };
      }
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    setSelectedChat: (state, action) => {
      state.selectedChat = action.payload;
    },
    updateSeenStatus: (state, action) => {
      const { messageIds, seenBy } = action.payload;

      const seenSet = new Set(messageIds);

      state.messages = state.messages.map((msg) => {
        if (seenSet.has(msg._id)) {
          return {
            ...msg,
            seenBy,
          };
        }
        return msg;
      });
    },
    updateDeliveredStatus: (state, action) => {
      const { messageIds, deliveredTo } = action.payload;

      const deliveredSet = new Set(messageIds);

      state.messages = state.messages.map((msg) => {
        if (deliveredSet.has(msg._id)) {
          const alreadyDelivered = msg.deliveredTo || [];
          if (!alreadyDelivered.includes(deliveredTo)) {
            return {
              ...msg,
              deliveredTo: [...alreadyDelivered, deliveredTo],
            };
          }
        }
        return msg;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        console.log("messages : ", action.payload);
        state.messages = [...action.payload];
        state.isLoading = false;
      })
      .addCase(fetchMessages.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(accessChat.fulfilled, (state, action) => {
        state.selectedChat = action.payload;
      });
  },
});

export const {
  setSelectedFriend,
  setMessages,
  addMessage,
  addTempMessage,
  updateTempProgress,
  replaceTempMessage,
  setUserId,
  setSelectedChat,
  updateSeenStatus,
  updateDeliveredStatus,
} = chatSlice.actions;

export default chatSlice.reducer;
