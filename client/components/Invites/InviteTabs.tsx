import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { Separator } from "../ui/separator"
import RecivedInvites from "./RecivedInvites"
import SentInvites from "./SentInvites"

export default function InvitesTabs() {
    return (
        <Tabs defaultValue="invites" >
            <TabsList className="w-full">
                <TabsTrigger value="recived"> Recived </TabsTrigger>
                <TabsTrigger value="sent"> Sent </TabsTrigger>
            </TabsList>
            <Separator></Separator>
            <TabsContent value="recived">
                <RecivedInvites></RecivedInvites>
            </TabsContent>
            <TabsContent value="sent">
                <SentInvites></SentInvites>
            </TabsContent>
        </Tabs>
    )
}
