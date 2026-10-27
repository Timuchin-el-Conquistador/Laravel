import { z } from "zod";
import { authSchema } from "../shared/auth.schema";

export const forgotPasswordSchema = z.object({
    email: authSchema.email
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
