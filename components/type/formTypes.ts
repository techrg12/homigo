import { signupSchema } from "@/lib/schemas/signupSchema";
import { loginSchema } from "@/lib/schemas/loginSchema";
import z from "zod";

export interface ActionState {
  error: Record<string, string[]>;
}

export type SignupFormData = z.infer<typeof signupSchema>;

export type LoginFormData = z.infer<typeof loginSchema>;

export interface ForgotFormType {
  email: string;
}
