import express from "express";
import { addFriend, changePassword, completeProfile, createGroup, forgetPassword, getChats, getContacts, getuser, login, logout, removeProfilePic, 
    resendOtp, 
    resetPassword, searchUsers, signup, updateProfile, verifyEmail 
} from "../controller/user.controller.js";
import { isLoggedIn } from "../middleware/authUser.js";
import upload from "../middleware/multer.js";

const authRouter = express.Router();

authRouter.post('/signup', signup);
authRouter.post('/verify-email', verifyEmail);
authRouter.post('/resend-otp', resendOtp);
authRouter.post('/complete-profile',upload.single("avatar"), completeProfile);
authRouter.post('/login', login);
authRouter.post('/forgetpassword', forgetPassword);
authRouter.post('/resetpassword/:resetToken', resetPassword);
authRouter.post('/addFriend', isLoggedIn, addFriend);
authRouter.post('/createGroup', isLoggedIn, upload.single("avatar"), createGroup);

authRouter.patch('/change-password',isLoggedIn, changePassword);

authRouter.put('/update-profile', isLoggedIn, upload.single("avatar"), updateProfile);

authRouter.get('/getuser',isLoggedIn, getuser);
authRouter.get('/logout', isLoggedIn, logout);
authRouter.get('/remove-profile-pic', isLoggedIn, removeProfilePic);
authRouter.get('/search', isLoggedIn, searchUsers);
authRouter.get('/getContacts', isLoggedIn, getContacts);

authRouter.get('/chats', isLoggedIn, getChats);

export default authRouter;