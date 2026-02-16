import { verifyToken } from "../utils/jwt";

export default function authorizeSocket(socket: any, next: any) {
    try {
        const token = socket.handshake.auth.token;
        const user = verifyToken(token);
        // console.log("hello", user);
        if (!user) {

        }
        socket.user = user;
        next();
    } catch (err) {
        console.log(err);
    }
    // next();
}