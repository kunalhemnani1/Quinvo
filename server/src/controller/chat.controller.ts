import { checkUser } from "../models/auth.model";
import getAllChats, { addPendingRequest, removePendingRequest, storeMessage } from "../models/chat.model";
import { Chat } from "../utils/types";

const getReciverId = (chatId: string, userId: string) => {
    const users = chatId.split("_");
    if (users[0] === userId)
        return users[1];
    if (users[1] == userId)
        return users[0];
    return null;
}

const generateChatId = (...uids: string[]): string => {
    uids.sort();
    return uids.join("_");
}

export default async function sendAndJoinChats(socket: any) {
    try {
        // TODO: attach chats to socket.user
        const userChats = await getAllChats(socket.user.id);
        socket.emit("chat:user_chats", { chats: userChats });
        userChats.forEach(chat => {
            socket.join(chat.chat_id);
        });
        socket.user.chats = userChats;

    } catch (err) {
        console.log("Error in sendAndJoinChats:", err);
    }
}

export async function getPendingRequest(socket: any) {
    try {
        const pendingReqs = await getPendingRequest(socket.user.id);
        socket.emit("chats:pending_request", { pendingReqs });
    } catch (err) {
        console.log(err);
    }
}

export async function send_request(socket: any, io: any, payload: any) {
    try {
        const friendUsername = payload.username;
        const friend = await checkUser(friendUsername);
        if (!friend) {
            socket.emit("chat:error", {
                message: "User not found",
            })
            return;
        }
        const resp = await addPendingRequest(generateChatId(friend.id, socket.user.id), socket.user.id, friend.id);
        io.to(friend.id).emit("chat:new_pending", { ...resp, username: socket.user.username, });
    } catch (err) {
        console.log("Error in send_request:", err);
    }

}
export async function accpet_request(socket: any, io: any, payload: any) {
    try {
        const { sender_id }: { sender_id: string } = payload;
        const chat_id = generateChatId(sender_id, socket.users.id);
        const resp = await removePendingRequest(chat_id);
        if (!resp?.chat_id)
            return socket.emit("error:400");
        //add chat
        socket.join(chat_id);
        io.in(sender_id).socketsJoin(chat_id);
        io.to(chat_id).emit("chat:new_chat", { chat_id });

    } catch (err) {
        if (err instanceof TypeError) {
            socket.emit("error:400");
            return;
        }
        socket.emit("error:500")
        return;
    }
}

export async function reject_request(socket: any, io: any, payload: any) {
    try {
        const { to }: { to: string } = payload;
        const chat_id = generateChatId(socket.user.id, to);
        await removePendingRequest(chat_id);
    } catch (err) {
        if (err instanceof TypeError) {
            socket.emit("error:400");
            return;
        }
        socket.emit("error:500")
        return;
    }
}

export async function sendMessage(socket: any, io: any, payload: any) {
    try {
        const { chat_id, message }: { chat_id: string, message: string } = payload;
        const chat: Chat = socket.user.chats.filter((obj: Chat) => obj.chatid === chat_id);
        if (!chat) {
            socket.emit("error:400");
            return;
        }
        const userId = socket.user.id;
        const data = await storeMessage(chat_id, message, userId);
        io.to(chat_id).emit("message", { ...data, from: socket.user.id });
        return;
    } catch (err) {
        if (err instanceof TypeError) {
            socket.emit("error:400")
        }
        else
            socket.emit("error:500")
    }
}