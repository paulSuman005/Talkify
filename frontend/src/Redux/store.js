import { configureStore } from "@reduxjs/toolkit";

import authSliceReducer from './Slices/authSlice.js';
import chatSlice from './Slices/chatSlice.js'
import contactSlice from './Slices/contactSlice.js';

const store = configureStore({
    reducer: {
        auth: authSliceReducer,
        contacts: contactSlice,
        chat: chatSlice,
    },
    devTools: true
});

export default store;