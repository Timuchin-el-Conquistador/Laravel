import styles from "./index.module.scss";
import { Head, Link } from "@inertiajs/react";
import { Box, Stack, Typography } from "@mui/material";
import { Input } from "@/components/ui/input/input.component";
import { Button } from "@/components/ui/button/button.component";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    forgotPasswordSchema,
    type ForgotPasswordFormValues,
} from "@/schemas/auth/forgot-password.schema";

export default function ForgotPassword() {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = (data: ForgotPasswordFormValues) => {
        // Connect to your Laravel password reset endpoint.
        console.log(data);
    };

    return (
        <>
            <Head title="Forgot Password" />

            <Box
                component="form"
                className={styles.login}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <Stack className={styles.login__content}>
                    <Box>
                        <Typography variant="h4" component="h1" gutterBottom>
                            Forgot Password?
                        </Typography>

                        <Typography
                            variant="body2"
                            className={styles.login__description}
                        >
                            Enter your email address and we'll send you a link
                            to reset your password.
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

                    <Button
                        type="submit"
                        fullWidth
                        size="large"
                        disabled={isSubmitting}
                    >
                        Send Reset Link
                    </Button>

                    <Typography variant="body2" className={styles.login__terms}>
                        Remember your password?{" "}
                        <Link href="/login">Sign In</Link>
                    </Typography>
                </Stack>
            </Box>
        </>
    );
}
