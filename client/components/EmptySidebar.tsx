import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import { MessageCircle, PlusIcon } from "lucide-react"

export default function EmptySidebar() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="default">
                    <MessageCircle />
                    {/* <Avatar className="size-12">
                        <AvatarImage
                            src="https://github.com/shadcn.png"
                            className="grayscale"
                        />
                        <AvatarFallback>LR</AvatarFallback>
                    </Avatar> */}
                </EmptyMedia>
                <EmptyTitle>It’s a little quiet here</EmptyTitle>
                <EmptyDescription>
                    Looks like you haven’t added any friends yet. Let’s change that!
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button size="sm"> <PlusIcon /> Add friends</Button>
            </EmptyContent>
        </Empty>
    )
}
