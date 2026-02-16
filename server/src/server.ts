const express = require('express')
const morgan = require('morgan')
const dotenv = require('dotenv')
const Socket = require('socket.io')
const cors = require('cors');
const cookieParser = require('cookie-parser');
import { createServer } from "http"
import AuthRouter from "./routes/auth.route"
import authorizeSocket from "./middleware/authorizeSocket"
import sendAndJoinChats, { reject_request, send_request, sendMessage } from "./controller/chat.controller"

dotenv.config();
const clientURL = "http://localhost:3000";
const app = express();
app.use(cors({
    origin: clientURL,
    credentials: true,
}));
app.use(cookieParser())
// app.options("*", krs());

app.use(morgan("tiny"));
app.use("/auth", AuthRouter);
const server = createServer(app);
const io = new Socket.Server(server, {
    cors: {
        origin: clientURL,
        credentials: true,
    },
    cookie: true,
})

const chatNamespace = io.of("/chat");
chatNamespace.use(authorizeSocket);

chatNamespace.on("connection", (socket: any) => {
    console.log("New client connected to chat namespace:", socket.id);

    socket.join(socket.user.id);
    socket.on("chat:init", async (payload: any) => { await sendAndJoinChats(socket) })
    socket.on("chat:send_request", async (payload: any) => { await send_request(socket, io, payload) })
    socket.on("chat:accept_request", async (payload: any) => { });
    socket.on("chat:reject_request", async (payload: any) => { await reject_request(socket, io, payload) });
    socket.on("chat:message", async (payload: any) => { sendMessage(socket, io, payload) });
    // socket.on("chat:mark_seen")
    socket.on("disconnect", () => {
        console.log("Client disconnected from chat namespace:", socket.id);
    });
})


server.listen(5000, () => {
    console.log("Server is running on port 5000");
})