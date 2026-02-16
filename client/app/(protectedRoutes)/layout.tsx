"use client"

import { useRouter } from "next/navigation";
import { useEffect } from "react"
import Loading from "../loading";
import useAuth from "@/hooks/useAuth";

export default function Layout({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    console.log(user)
    const router = useRouter();
    useEffect(() => {
        if (!user)
            router.replace("/login");
    }, [])
    if (!user) {
        return <Loading></Loading>
    }
    return children
}