import { z } from "zod";

export const forgotSchema = z.object({
  email: z
    .string()
    .trim().toLowerCase()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address")),
});
