import styles from "./index.module.scss";
import { Head } from "@inertiajs/react";
import { Box, Link, Stack, Typography } from "@mui/material";
import { Input } from "@/components/ui/input/input.component";
import { Button } from "@/components/ui/button/button.component";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    registrationSchema,
    type RegistrationFormValues,
} from "@/schemas/auth/registration.schema";

export default function Login() {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<RegistrationFormValues>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            role: "",
        },
    });

    const onSubmit = (data: RegistrationFormValues) => {
        console.log(data);
    };

    return (
        <>
            <Head title="Login" />

            <Box
                component="form"
                className={styles.login}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <Stack className={styles.login__content}>
                    <Box>
                        <Typography variant="h4" component="h1" gutterBottom>
                            Sign In
                        </Typography>

                        <Typography
                            variant="body2"
                            className={styles.login__description}
                        >
                            Enter your credentials to sign in to your account.
                        </Typography>
                    </Box>
                    <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                label="Email"
                                type="email"
                                placeholder="Enter Email"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />
                        )}
                    />

                    <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                label="Password"
                                type="password"
                                placeholder="Enter Password"
                                error={!!errors.password}
                                helperText={errors.password?.message}
                            />
                        )}
                    />
                    <Link href="/forgot-password" underline="hover">
                        Forgot password?
                    </Link>
                    <Button type="submit" fullWidth size="large">
                        Sign In
                    </Button>
                    <Typography variant="body2" className={styles.login__terms}>
                        Don't have an account?{" "}
                        <Link href="/sign-up" underline="hover">
                            Sign Up
                        </Link>
                    </Typography>
                </Stack>
            </Box>
        </>
    );
}
