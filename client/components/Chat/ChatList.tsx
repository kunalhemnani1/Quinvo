import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel } from '../ui/sidebar'
import ChatLabel from './ChatLabel'

export default function ChatList({ chats, setChat }) {
    const ChatClickHandler = (val) => {
        setChat(val);
    }
    return (
        <SidebarGroup>
            <SidebarGroupLabel>Chats</SidebarGroupLabel>
            <SidebarGroupContent>
                <div className='flex flex-col gap-2'>
                    {
                        chats.map((val, idx) => {
                            return (
                                <ChatLabel chat={val} key={idx} onClick={ChatClickHandler} />
                            )
                        })
                    }
                </div>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}
