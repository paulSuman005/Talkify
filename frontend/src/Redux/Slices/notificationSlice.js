import { createSlice } from "@reduxjs/toolkit"



const initialState = {
  notificaionList: null,
  isLoading: false,
  error: null
}

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {

  }
});

export default notificationSlice.reducer;