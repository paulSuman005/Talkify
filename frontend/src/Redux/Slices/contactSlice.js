import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";


const initialState = {
    contacts: [],
    loading: false,
    error: null
}


export const fetchContacts = createAsyncThunk('/user/contacts', async (_, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get('/auth/user/getContacts');
        console.log("res of fetchContacts : ", res);
        return res.data.data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || "Failed to fetch contacts");
    }
})


export const addFriend = createAsyncThunk("user/addfriend", async (data) => {
    try {
        const resPromise = axiosInstance.post('/auth/user/addFriend', data);

        toast.promise(resPromise, {
            loading: "Wait! for processing...",
            success: "Successfully added friend",
            error: (error) => error.response?.data?.message || "Failed to add friend",
        });

        const res = await resPromise;
        console.log('addFriend in contact : ', res);
        return res.data.data;
    } catch (error) {
        toast.error(error.response?.data?.message || "Unexpected error");
        throw error;
    }
});

export const createGroup = createAsyncThunk("user/createGroup", async (data) => {
    try {
        const resPromise = axiosInstance.post('/auth/user/createGroup', data);

        toast.promise(resPromise, {
            loading: "Wait! Group is creating...",
            success: "Group creation successful!",
            error: (error) => error.response?.data?.message || "Failed to create Group"
        })

        const res = await resPromise;
        console.log('creating group in contact : ', res);
        return res.data.data;
    } catch (err) {
        toast.error(err.response?.data?.message || "Unexpected error");
        throw err;
    }
})

const contactSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
        setOnlineUsers: (state, action) => {
            const onlineUser = action.payload;
            state.contacts = state.contacts.map((contact) => ({
                ...contact,
                isOnline: onlineUser.includes(contact._id),
            }));
        },
        updateContact: (state, action) => {
            const updatedContact = action.payload;
            const index = state.contacts.findIndex(c => c._id === updatedContact._id);
            if (index !== -1) {
                state.contacts[index] = { ...state.contacts[index], ...updatedContact };
            }
        },
        setTypingStatus: (state, action) => {
            const { userId, isTyping } = action.payload;
            state.contacts = state.contacts.map((contact) => ({
                ...contact,
                isTyping: contact._id === userId ? isTyping : contact.isTyping
            }));
        },
        setRecordingStatus: (state, action) => {
            const { userId, isRecording } = action.payload;
            state.contacts = state.contacts.map((c) => ({
                ...c,
                isRecording: c._id === userId ? isRecording : c.isRecording
            }))
        },
        incrementUnreadCount: (state, action) => {
            const friendId = action.payload;
            const friend = state.contacts.find(c => c._id === friendId);
            if (friend) {
                friend.unreadCount = (friend.unreadCount || 0) + 1;
            }
        },

        resetUnreadCount: (state, action) => {
            const contactId = action.payload;
            const index = state.contacts.findIndex((c) => c._id === contactId);
            if (index !== -1) {
                state.contacts[index] = {
                    ...state.contacts[index],
                    unreadCount: 0,
                };
            }
        },
        updateLastSeen: (state, action) => {
            const { friendId, lastSeen } = action.payload;
            state.contacts.map((c) => {
                if (c._id === friendId) {
                    c.lastSeen = lastSeen;
                }
            })
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchContacts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                console.log("action payload : ", action.payload);
                state.contacts = action.payload;
                state.contacts = action.payload.map(contact => ({
                    ...contact,
                    isTyping: false,
                    isRecording: false
                }));
                state.loading = false;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                toast.error(action.payload);
            })
            .addCase(addFriend.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.contacts.push(action.payload);
            })
            .addCase(createGroup.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.contacts.unshift(action.payload);
            })
            .addCase(createGroup.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                toast.error(action.payload);
            })
    }

})


export const { setOnlineUsers, updateContact, setTypingStatus, incrementUnreadCount, resetUnreadCount, updateLastSeen, setRecordingStatus } = contactSlice.actions;
export default contactSlice.reducer;