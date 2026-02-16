"use client";

import useAuth from "@/hooks/useAuth";
import useChatSocket from "@/hooks/useChatSocket";
import AppSidebar from "../AppSidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
export default function Page() {
    const { user } = useAuth();
    const socket = useChatSocket(user);
    const intialchats = [{
        chat_id: "abc",
        username: "xyz"
    },
    { chat_id: "what", username: "hsjdl" }];
    const [chats, setChats] = useState(intialchats);
    const [currchat, setCurrChat] = useState(null);
    return <SidebarProvider>
        <AppSidebar user={user} key={user?.id} chats={chats}></AppSidebar>
        <SidebarTrigger></SidebarTrigger>
        <main className="ml-2">
            hello
        </main>
    </SidebarProvider >
}