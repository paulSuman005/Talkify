import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

import axiosInstance from "../../Helpers/axiosInstance";

const initialState = {
    isLoggedIn: localStorage.getItem('isLoggedIn') || false,
    data: localStorage.getItem('data') != undefined ? JSON.parse(localStorage.getItem('data')) : {}
}

export const createAccount = createAsyncThunk("auth/signup", async(data) => {
    try{
        const res = axiosInstance.post("/auth/user/signup", data);

        toast.promise(res, {
            loading: "Wait! creating your account",
            success: (response) => {
                return response?.data?.message
            },
            error: "Failed to create your account"
        })
        
        return (await res).data;
    }catch(e){
        toast.error(e.response?.data?.message);
    }
})

export const verifyUserEmail = createAsyncThunk("auth/verifyEmail", async(data) => {
    try {
        const res = axiosInstance.post("/auth/user/verify-email", data);

        toast.promise(res, {
            loading: "Wait! otp is verifing",
            success: (response) => {
                return response.data?.message;
            },
            error: "Failed to verify"
        })
        
        return (await res).data;
    } catch (error) {
        toast.error(error.response?.data?.message);
    }
})

export const resendOtpToVerifyEmail = createAsyncThunk("auth/resendOtp",async (data) => {
    try {
        const res = axiosInstance.post("/auth/user/resend-otp", data);

        toast.promise(res, {
            loading: "Wait! new otp is sending to your email",
            success: (response) => {
                return response.data?.message;
            },
            error: "Failed to resend otp please try again"
        })

        return (await res).data;
    } catch (error) {
        toast.error(error.response?.data?.message);
    }
})

export const completeUserProfile = createAsyncThunk("auth/completeProfile", async (data) => {
    try {
        const res = axiosInstance.post("auth/user/complete-profile", data);

        toast.promise(res, {
            loading: "Wait! profile in process",
            success: (response) => {
                return response.data?.message;
            },
            error: "Failed to complete your profile please try again"
        })

        return (await res).data;
    } catch (error) {
        toast.error(error.response?.data?.message);
    }
})

export const loginUser = createAsyncThunk("auth/login", async(data) => {
    try {
        const res = axiosInstance.post("/auth/user/login", data);

        toast.promise(res, {
            loading: "Wait! login to your account",
            success: (response) => {
                return response?.data?.message;
            },
            error: "Failed to login"
        })

        return (await res).data
    } catch (error) {
        toast.error(error.response?.data?.message);
    }
    
})

export const getUserData = createAsyncThunk("user/details", async (_, { rejectWithValue }) => {
    try {
        const res = axiosInstance.get("auth/user/getUser");

        return (await res).data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Unauthorized, please login");
    }
})

export const logoutUser = createAsyncThunk("user/logout", async ()=> {
    try {
        const res = axiosInstance.get("/auth/user/logout");

        toast.promise(res, {
            loading: "Wait! logout in processing...",
            success: (response) => {
                return response.data?.message;
            },
            error: "Failed to logout, Please try again"
        })

    } catch (error) {
        toast.error(error.response?.data?.message);
    }

})

export const updateProfile = createAsyncThunk("user/updateProfile", async (data) => {
    try{
        const res = axiosInstance.put('auth/user/update-profile', data);
        toast.promise(res, {
            success: 'successfully updated',
            loading: 'Wait! Processing...',
            error: (response) => {
                return response.data.message
            }
        })
        return (await res).data;
    }catch(e) {
        toast.error(e.response?.data?.message);
    }
})


const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(completeUserProfile.fulfilled, (state, action) => {
            localStorage.setItem("isLoggedIn", true);
            localStorage.setItem("data", JSON.stringify(action.payload?.data));
            state.data = action.payload?.data;
            state.isLoggedIn = true;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            localStorage.setItem("data", JSON.stringify(action.payload?.data));
            localStorage.setItem("isLoggedIn", true);
            state.data = action.payload?.data;
            state.isLoggedIn = true;
        })
        .addCase(getUserData.fulfilled, (state, action) => {
            if(!action?.payload?.data) return;
            localStorage.setItem("data", JSON.stringify(action?.payload?.data));
            localStorage.setItem("isLoggedIn", true);
            state.isLoggedIn = true;
            state.data = action?.payload?.data;
        })
        .addCase(getUserData.rejected, (state, action) => {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("data");
            state.isLoggedIn = false;
            state.data = {};
            toast.error(action.payload || "Session expired. Please log in again.");
        })
        .addCase(logoutUser.fulfilled, (state) => {
            localStorage.clear();
            state.data = {};
            state.isLoggedIn = false;
        })
        .addCase(updateProfile.fulfilled, (state, action) => {
            localStorage.setItem("data", JSON.stringify(action?.payload?.data));
            localStorage.setItem("isLoggedIn", true);
            state.data = action.payload?.data;
        })
    }
});


// export const {} = authSlice.actions;
export default authSlice.reducer;