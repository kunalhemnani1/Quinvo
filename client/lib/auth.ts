import { loginSchema, signupSchema } from "@/types/types";
import axios, { AxiosError } from "axios";
import * as z from "zod/v4";

const url = process.env.NEXT_PUBLIC_API_URL;

export async function login(data: z.infer<typeof loginSchema>) {
    try {
        const resp = await axios.post(url + "/auth/login", data, { withCredentials: true });
        return resp;
    } catch (err) {
        if (err instanceof AxiosError) {
            return { success: false, message: err.response?.data.message }
        }
        return { status: 500, data: { success: false, message: "Internal Server error" } }
    }
}

export async function logout() {
    try {
        const resp = await axios.get(url + "/auth/logout", { withCredentials: true });
        return resp;
    } catch (err) {

    }
}

export async function signup(data: z.infer<typeof signupSchema>) {
    try {

    } catch (err) {


    }
}

export async function getSession() {
    try {
        const resp = await axios.get(url + "/auth/session", { withCredentials: true });
        return resp;
    } catch (err) {
        return { status: 500, data: { success: false, message: "Internal Server error" } };

    }
}