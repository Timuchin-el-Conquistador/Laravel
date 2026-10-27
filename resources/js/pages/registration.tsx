
import styles from "./index.module.scss";
import { Head } from "@inertiajs/react";
import { Box, Link, Stack, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dropdown } from "../components/ui/dropdown/dropdown.component";
import { Input } from "@/components/ui/input/input.component";
import { Button } from "@/components/ui/button/button.component";
import {
    registrationSchema,
    type RegistrationFormValues,
} from "@/schemas/auth/registration.schema";

type RegisterProps = {
    roles: string[];
};

export default function Registration({ roles }: RegisterProps) {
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
            <Head title="Registration" />

            <Box
                component="form"
                className={styles.registration}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <Stack className={styles.registration__content}>
                    <Box>
                        <Typography variant="h4" component="h1" gutterBottom>
                            Sign Up
                        </Typography>

                        <Typography
                            variant="body2"
                            className={styles.registration__description}
                        >
                            Please fill in this form to create an account.
                        </Typography>
                    </Box>

                    <Controller
                        name="role"
                        control={control}
                        render={({ field }) => (
                            <Dropdown roles={roles} {...field} />
                        )}
                    />

                    <Controller
                        name="username"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                label="Username"
                                placeholder="Enter Username"
                                error={!!errors.username}
                                helperText={errors.username?.message}
                            />
                        )}
                    />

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

                    <Typography
                        variant="body2"
                        className={styles.registration__terms}
                    >
                        By creating an account, you agree to our{" "}
                        <Link href="#" underline="hover">
                            Terms & Privacy
                        </Link>
                        .
                    </Typography>

                    <Button type="submit" fullWidth size="large">
                        Sign Up
                    </Button>

                    <Typography
                        variant="body2"
                        className={styles.registration__terms}
                    >
                        Already have an account?{" "}
                        <Link href="/sign-in" underline="hover">
                            Sign In
                        </Link>
                    </Typography>
                </Stack>
            </Box>
        </>
    );
}
