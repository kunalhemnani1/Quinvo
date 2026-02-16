"use client"
import { useState } from "react"
import * as z from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form"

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
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";
import { signupSchema } from "@/types/types";


export default function Page() {
    const [isDisabled, setIsDisabled] = useState(false);
    const form = useForm<z.infer<typeof signupSchema>>(
        {
            resolver: zodResolver(signupSchema),
            defaultValues: {
                email: "",
                username: "",
                password: "",
                first_name: "",
                last_name: "",
            }
        }
    )
    const onSubmit = (data: z.infer<typeof signupSchema>) => {
        setIsDisabled(true);
        console.log(data);
    }
    return <div className={`h-screen flex justify-end`}>
        <div className="flex-1 max-w-2xl flex justify-center items-center">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Signup</CardTitle>
                    <CardDescription>
                        Already have a account ?
                    </CardDescription>
                    <CardAction>
                        <Link href="/login"><Button variant="link" >Login </Button></Link>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <div className="flex gap-2">
                                <Controller
                                    name="first_name"
                                    control={form.control}
                                    render={({ field, fieldState }) => {
                                        return (
                                            <Field className="grid gap-2">
                                                <FieldLabel>First Name</FieldLabel>
                                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                <Input
                                                    {...field}
                                                    aria-invalid={fieldState.invalid}
                                                    id="first_name"
                                                    placeholder=""
                                                    autoComplete="off"
                                                    required
                                                />
                                            </Field>
                                        )
                                    }}>
                                </Controller>
                                <Controller
                                    name="last_name"
                                    control={form.control}
                                    render={({ field, fieldState }) => {
                                        return (
                                            <Field className="grid gap-2">
                                                <FieldLabel>Last Name</FieldLabel>
                                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                <Input
                                                    {...field}
                                                    aria-invalid={fieldState.invalid}
                                                    id="last_name"
                                                    placeholder=""
                                                    autoComplete="off"
                                                    required
                                                />
                                            </Field>
                                        )
                                    }}>
                                </Controller>
                            </div>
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
                                name="username"
                                control={form.control}
                                render={({ field, fieldState }) => {
                                    return (
                                        <Field className="grid gap-2">
                                            <FieldLabel>Username</FieldLabel>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                            <Input
                                                {...field}
                                                aria-invalid={fieldState.invalid}
                                                id="username"
                                                placeholder="Example1"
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
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Field>
                        <Button type="submit" form="login-form" className="w-full" disabled={isDisabled}>
                            {
                                isDisabled ? <Spinner></Spinner> : null
                            }
                            Signup
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    </div>
}