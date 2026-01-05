import express from 'express'
import { accessChat, accessGroupChat } from '../controller/chat.controller.js';
import { isLoggedIn } from '../middleware/authUser.js';


const chatRouter = express.Router();


chatRouter.post('/accessChat', isLoggedIn, accessChat);
chatRouter.post('/accessGroupChat', isLoggedIn, accessGroupChat);

export default chatRouter;