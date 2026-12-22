import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please provide a valid email address."),
  password: z
    .string()
    .min(1, "Password is required."),
});

export type LoginValidationInput = z.infer<typeof loginSchema>;
