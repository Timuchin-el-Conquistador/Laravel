import { z } from "zod";
import {
    PASSWORD_CONTAINS_UPPERCASE_REGEX,
    PASSWORD_CONTAINS_LOWERCASE_REGEX,
    PASSWORD_CONTAINS_NUMBER_REGEX,
    ALLOWED_SPECIAL_CHARACTERS_REGEX,
    PASSWORD_ASCII_ONLY_REGEX,
    EMAIL_DOMAIN_EXTENSION_REGEX,
    EMAIL_ALLOWED_CHARACTERS_REGEX,
} from "@/constants/regex";

export const authSchema = {
    email: () =>
        z
            .string()
            .min(1, "Email is required")
            .refine((val) => EMAIL_DOMAIN_EXTENSION_REGEX.test(val), {
                message:
                    "Improper format. Please use the following format: example@domain.com (.net, .org, etc)",
            })
            .refine((val) => EMAIL_ALLOWED_CHARACTERS_REGEX.test(val), {
                message:
                    "Only Latin letters, numbers, dashes “-” and dots “.” are available",
            }),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(22, "Password must be at most 22 characters")
        .refine((val) => PASSWORD_CONTAINS_UPPERCASE_REGEX.test(val), {
            message: "Password must contain at least one uppercase letter",
        })
        .refine((val) => PASSWORD_CONTAINS_LOWERCASE_REGEX.test(val), {
            message: "Password must contain at least one lowercase letter",
        })
        .refine((val) => PASSWORD_CONTAINS_NUMBER_REGEX.test(val), {
            message: "Password must contain at least one number",
        })
        .refine((val) => ALLOWED_SPECIAL_CHARACTERS_REGEX.test(val), {
            message: `Password must contain at least one special character: ${ALLOWED_SPECIAL_CHARACTERS_REGEX.source}`,
        })
        .refine((val) => PASSWORD_ASCII_ONLY_REGEX.test(val), {
            message: "Password cannot contain forbidden characters",
        })
}