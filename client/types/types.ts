import z4, * as z from "zod/v4"
export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email cannot be empty")
        .regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Please enter a valid email address"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(
            /^(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).{8,}$/,
            {
                message:
                    "Password must contain at least one uppercase letter and one special character",
            }
        ),
});

export const signupSchema = z.object({
    email: z
        .string()
        .min(1, "Email cannot be empty")
        .regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Please enter a valid email address"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(
            /^(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).{8,16}$/,
            {
                message:
                    "Password must contain at least one uppercase letter and one special character",
            }
        ),
    username: z.string(),
    first_name: z
        .string()
        .min(2, "First name should be at least 2 characters long"),
    last_name: z.string().min(2),

});

export type User = {
    id: string,
    token: string,
    username: string,
    email: string,
    exp: number,
    iat: number,
}

export type AuthContextType = {
    user: User | null,
    setSession: () => Promise<void>,
    loginHandler: (data: z4.infer<typeof loginSchema>) => Promise<{ success: boolean; message?: undefined; } | { success: boolean; message: string; }>,
    logOutHandler: () => Promise<void>,

};