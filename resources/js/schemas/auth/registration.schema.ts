import { z } from "zod";
import {
    LATIN_WITH_SYMBOLS_REGEX,
} from "@/constants/regex";
import { authSchema } from "../shared/auth.schema";

export const registrationSchema = z.object({
    username: () =>
        z
            .string()
            .nonempty("The field is required")
            .min(1, "Username name is required")
            .max(50, "Should be from 1 to 50 characters long")
            .regex(
                LATIN_WITH_SYMBOLS_REGEX,
                "Please use Latin letters and optionally ' or -",
            ),
    email: authSchema.email,
    password: authSchema.password,
    role: z.string().min(1, "Please select a role"),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
