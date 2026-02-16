"use client"

import { getSession, login, logout } from "@/lib/auth";
import { AuthContextType, loginSchema } from "@/types/types";
import Loading from "@/app/loading";
import { createContext, useState, useEffect, useEffectEvent } from "react"
import Cookies from "js-cookie";
import z4 from "zod/v4";
import { useRouter } from "next/navigation";


export const AuthContext = createContext<AuthContextType | undefined>(undefined)


export default function AuthContextProvider({ children }:
    {
        children: React.ReactNode;
    }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const setSession = async () => {
        const resp = await getSession();
        if (resp.status == 200 && resp.data.success)
            setUser({ ...resp.data.user, token: resp.data.token });
        else
            setUser(null);
    }

    const loginHandler = async (data: z4.infer<typeof loginSchema>) => {
        const resp = await login(data);
        if (resp.status === 200 && resp.data.success) {
            await setSession();
            return { success: true }
        } else {
            return { success: false, message: resp.data.message }
        }
    }

    const logOutHandler = async () => {
        await logout();
        setUser(null);
        router.replace("/login");

    }

    const setupIntialSession = useEffectEvent(() => {
        setSession().then(() => {
            setLoading(false);
        })
    })

    useEffect(() => {
        setupIntialSession();
    }, [])

    if (loading) {
        return <Loading></Loading>
    }

    return (
        <AuthContext.Provider value={{ user, setSession, loginHandler, logOutHandler }}>
            {children}
        </AuthContext.Provider>
    )
}
