import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { UserPlus } from "lucide-react"

export default function InviteFriendsDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="flex justify-start"><UserPlus></UserPlus> Add friend </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle> Invite a friend </DialogTitle>
                    <DialogDescription>
                        Enter their username to send a friend request.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-2">
                    <div className="grid flex-1 gap-2">
                        <Input
                            placeholder="Usernames are case-sensitive"
                            id="link"
                        />
                    </div>
                </div>
                <DialogFooter className="sm:justify-start">
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">
                            Invite
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
