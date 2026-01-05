import 'dotenv/config';
import app from "./app.js";
import dbConnection from './config/db.config.js';
import cloudinary from 'cloudinary';
import './automation/removeUser.js';
import { createServer } from 'http';
import { Server } from 'socket.io';
import {handleSocketConnection} from "./socket/socketHander.js";


const PORT = process.env.PORT || 5010;

// cloudinary configuration
cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});


const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL,
        credentials: true
    }
})

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);
    handleSocketConnection(io, socket);
});

export { io };

server.listen(PORT, async () => {
    await dbConnection();
    console.log(`server is listenning at http://localhost:${PORT}`);
})