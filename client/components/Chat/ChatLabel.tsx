import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ChatLabel({ chat, onClick }) {
    return (
        <div className="flex gap-4  p-1 items-center bg-neutral-100 dark:bg-neutral-800 rounded-lg border-2" onClick={onClick}>
            <Avatar className="size-10">
                <AvatarFallback className="bg-neutral-200 dark:bg-neutral-700"> {chat.username[0].toUpperCase()} </AvatarFallback>
            </Avatar>
            <div className="text-md">
                {chat.username}
            </div>
        </div>
    )
}