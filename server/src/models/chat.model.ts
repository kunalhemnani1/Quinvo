import db from "../db/config";

export default async function getAllChats(userId: string) {
    const data = await db.query({
        text: "SELECT chat_id,friend_id as userId,username FROM UserChats AS c JOIN Users as u ON c.friend_id = u.id WHERE c.user_id = $1",
        values: [userId],
    })
    return data.rows;
}

export async function getPendingRequest(user_id: string) {
    const data = await db.query({
        text: "SELECT sender_id,username FROM PendingReq AS p JOIN Users AS u ON u.id = p.sender_id WHERE receiver_id = $1",
        values: [user_id],
    })
    return data.rows;
}

export async function addPendingRequest(chat_id: string, sender_id: string, receiver_id: string) {
    const data = await db.query({
        text: "INSERT INTO PendingReq(chat_id,sender_id,receiver_id) VALUES($1,$2,$3) RETURNING chat_id,sender_id",
        values: [chat_id, sender_id, receiver_id],
    })
    return data.rows[0];
}
export async function storeMessage(chatId: string, message: string, sender_id: string) {
    const data = await db.query({
        text: "INSERT INTO Messages(chat_id,sender_id,content) VALUES($1,$2,$3) RETURNING chat_id,content,created_at ",
        values: [chatId, sender_id, message]
    })
    return data.rows[0];
}

export async function removePendingRequest(chat_id: string) {
    const data = await db.query({
        text: "DELETE FROM PendingReq WHERE chat_id = $1 RETURNING chat_id",
        values: [chat_id],
    })
    return data.rows[0];
}