import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { AuthContextType } from "@/types/types";

export default function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error("Auth context not provided")
    return ctx;
}