import { z } from "zod";
import { authSchema } from "../shared/auth.schema";

export const loginSchema = z.object({
    email: authSchema.email,
    password: authSchema.password,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
