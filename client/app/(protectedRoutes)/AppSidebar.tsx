import ChatList from "@/components/Chat/ChatList";
import EmptySidebar from "@/components/EmptySidebar";
import InviteFriendsDialog from "@/components/InviteFriendsDialog";
import ShowInvitesDialog from "@/components/Invites/ShowInvitesDialog";
import { NavUser } from "@/components/ui/nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarProvider, SidebarSeparator, SidebarTrigger } from "@/components/ui/sidebar";
import useAuth from "@/hooks/useAuth";

export default function AppSidebar() {
    const { user, logOutHandler } = useAuth();
    return <Sidebar>
        <SidebarHeader>
            <InviteFriendsDialog></InviteFriendsDialog>
            <ShowInvitesDialog></ShowInvitesDialog>
        </SidebarHeader>
        <SidebarContent>
            {chats.length === 0 ? <EmptySidebar></EmptySidebar> : <ChatList chats={chats}></ChatList>}
        </SidebarContent>
        <SidebarFooter>
            <SidebarSeparator></SidebarSeparator>
            <NavUser user={user} logout={logOutHandler}></NavUser>
        </SidebarFooter>
    </Sidebar>
}