"use client"
import { io, Socket } from "socket.io-client";

import { useEffectEvent, useEffect, useState } from "react"
import { User } from "@/types/types";

export default function useChatSocket(user: User) {
    const [socket, setSocket] = useState<Socket | null>(null);
    const setMySocket = useEffectEvent((value: Socket) => {
        setSocket(value);
    });
    useEffect(() => {
        const s: Socket = io("http://localhost:5000/chat", {
            withCredentials: true,
            auth: {
                token: user?.token
            }
        });
        setMySocket(s);
        s.connect();
        s.on("connect", () => {
            s.emit("chat:init");
            s.on("chat:user_chats", (payload) => {
                console.log(payload);
            })

        })
        return () => {
            setSocket(null);
            s.disconnect();
        }
    }, [setSocket]);
}