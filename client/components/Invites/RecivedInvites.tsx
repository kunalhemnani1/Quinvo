import { Check, X } from "lucide-react";
import { Button } from "../ui/button";
import { Item, ItemActions, ItemContent, ItemHeader, ItemTitle } from "../ui/item";

const invites = [
    {
        username: "abcd",
    },
    {
        username: "xyz",
    }
]

export default function RecivedInvites() {
    return (
        <div className="flex flex-col gap-2">
            {
                invites.map((v, i) => {
                    return (
                        <Item key={i} variant={"outline"}>
                            <ItemContent>
                                <ItemTitle> {v.username} </ItemTitle>
                            </ItemContent>
                            <ItemActions>
                                <Button variant={"outline"} className="bg-green-200"> <Check />Accept </Button>
                                <Button variant={"outline"} className="bg-red-200"> <X /> Reject </Button>
                            </ItemActions>
                        </Item>
                    )
                })
            }
        </div>
    )
}
