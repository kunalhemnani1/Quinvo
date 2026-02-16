"use client"
import { useEffect, useState } from "react"
import * as z from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form"
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { loginSchema } from "@/types/types";
import Loading from "../loading";
import useAuth from "@/hooks/useAuth";

export default function Page() {
    // const { theme }: { theme: string; } = useContext(ThemeContext);
    const { loginHandler, user } = useAuth();
    const router = useRouter();
    const [isDisabled, setIsDisabled] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);
    const form = useForm<z.infer<typeof loginSchema>>(
        {
            resolver: zodResolver(loginSchema),
            defaultValues: {
                email: "",
                password: "",
            }
        }
    )
    const onSubmit = async (data: z.infer<typeof loginSchema>) => {
        setIsDisabled(true)
        const res = await loginHandler(data);
        if (res.success)
            router.replace("/home");
        else {
            setLoginError(res.message || null);
            setIsDisabled(false);
        }
    }

    useEffect(() => {
        if (user)
            router.replace("/home");
    }, [])
    if (user)
        return <Loading></Loading>
    return <div className={`h-screen flex justify-end`}>
        <div className="flex-1 max-w-2xl flex justify-center items-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Link href="/signup"><Button variant="link">Sign Up</Button></Link>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <Controller
                                name="email"
                                control={form.control}
                                render={({ field, fieldState }) => {
                                    return (
                                        <Field className="grid gap-2">
                                            <FieldLabel>Email</FieldLabel>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                            <Input
                                                {...field}
                                                aria-invalid={fieldState.invalid}
                                                id="email"
                                                placeholder="m@example.com"
                                                autoComplete="off"
                                                required
                                            />
                                        </Field>
                                    )
                                }}>
                            </Controller>
                            <Controller
                                name="password"
                                control={form.control}
                                render={({ field, fieldState }) => {
                                    return (
                                        <Field className="grid gap-2">
                                            <div className="flex items-center">
                                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                                <a
                                                    href="#"
                                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                                >
                                                    Forgot your password?
                                                </a>
                                            </div>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                            <Input {...field}
                                                id="password"
                                                type="password"
                                                required
                                                aria-invalid={fieldState.invalid}
                                                autoComplete="off" />
                                        </Field>
                                    )
                                }}
                            ></Controller>
                        </FieldGroup>
                    </form>
                    {
                        loginError && <div>
                            {loginError}
                        </div>
                    }
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Field>
                        <Button type="submit" form="login-form" className="w-full" disabled={isDisabled}>
                            {
                                isDisabled ? <Spinner></Spinner> : null
                            }
                            Login
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    </div>
}