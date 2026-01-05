import express from 'express';
import { getMessages, markSeenMessages, sendMessage } from '../controller/massage.controller.js';
import { isLoggedIn } from '../middleware/authUser.js';
import upload from '../middleware/multer.js';


const messageRouter = express.Router();


messageRouter.post('/sendMessage/:chatId', isLoggedIn, upload.single("media"), sendMessage);
messageRouter.get("/getMessages/:chatId", isLoggedIn, getMessages);
messageRouter.put('/markMessages', isLoggedIn, markSeenMessages);


export default messageRouter;