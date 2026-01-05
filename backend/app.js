import express from 'express';
import authRouter from './router/user.route.js';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import errorMiddleware from './middleware/error.middleware.js';
import cors from 'cors';
import chatRouter from './router/chat.route.js';
import messageRouter from './router/message.route.js';


const app = express(); // creating instance of express


const corsOptions = {
    origin: process.env.FRONTEND_URL,
    credentials: true
}

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev')); // for log management


app.use('/auth/user', authRouter);
app.use('/user/conversations', chatRouter);
app.use('/user/messages/', messageRouter);

app.use('/', (req, res) => {
    res.send("hello suman");
})

app.all('*', (req, res) => {
    res.status(404).send('oops! 404 page not found.');
})

app.use(errorMiddleware); // generic middleware for error handling.

export default app;