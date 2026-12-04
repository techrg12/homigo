"use server";

import {
  ForgotFormType,
  LoginFormData,
  SignupFormData,
} from "@/components/type/formTypes";
import { db } from "@/db";
import { users } from "@/db/schemas";
import { auth } from "@/lib/auth";
import { forgotSchema } from "@/lib/schemas/forgotSchema";
import { loginSchema } from "@/lib/schemas/loginSchema";
import { signupSchema } from "@/lib/schemas/signupSchema";
import { isPhoneTaken } from "@/lib/services/authService";
import { APIError } from "better-auth/api";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { z } from "zod";

export const createAccountAction = async (input: SignupFormData) => {
  const result = signupSchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      errors: z.flattenError(result.error).fieldErrors,
    };
  }
  const first_name = result.data.first_name;
  const last_name = result.data.last_name;
  const email = result.data.email;
  const phone = result.data.phone;
  const password = result.data.password;
  const role = result.data.role;

  const fullPhone = phone ? `+91${phone}` : undefined;

  try {
    if (fullPhone) {
      await isPhoneTaken(fullPhone);
    }

    const res = await auth.api.signUpEmail({
      body: {
        name: `${first_name} ${last_name}`,
        email,
        password,
        first_name,
        last_name,
        phone: fullPhone,
      },
    });

    if (role === "owner") {
      await db
        .update(users)
        .set({ role: "owner" })
        .where(eq(users.id, res.user.id));
    }

    return { success: true, message: "Account created!" };
  } catch (error) {
    if (error instanceof Error && error.message === "PHONE_EXIST") {
      return {
        success: false,
        errors: { phone: ["Phone already registered"] },
      };
    }
    if (error instanceof APIError) {
      return { success: false, errors: { email: [error.message] } };
    }
    return { success: false, message: "Something went wrong" };
  }
};

export const loginAction = async (input: LoginFormData) => {
  const result = loginSchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await auth.api.signInEmail({ body: result.data });
    return { success: true, message: "Welcome back!" };
  } catch (error) {
    // 403 = password sahi hai, lekin email abhi verify nahi hui. Naya OTP bhejo.
    if (error instanceof APIError && error.statusCode === 403) {
      await auth.api.sendVerificationOTP({
        body: { email: result.data.email, type: "email-verification" },
      });
      return { success: false, needsVerification: true };
    }
    if (error instanceof APIError) {
      return { success: false, message: "Invalid email or password" };
    }
    return { success: false, message: "Something went wrong" };
  }
};

export const forgotAction = async (input: ForgotFormType) => {
  const result = forgotSchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      errors: z.flattenError(result.error).fieldErrors,
    };
  }
  try {
    await auth.api.requestPasswordReset({
      body: {
        email: result.data.email,
        redirectTo: `${process.env.BETTER_AUTH_URL}/reset-password`,
      },
    });
    return {
      success: true,
      message:
        "If an account exists with this email, you will receive a password reset link",
    };
  } catch (error) {
    console.error("Forgot password error:", error);
    return {
      success: false,
      message: "Unable to process your request. Please try again later.",
    };
  }
};

export const logoutAction = async () => {
  try {
    await auth.api.signOut({ headers: await headers() });
    return { success: true, message: "Logged out successfully" };
  } catch {
    return { success: false, message: "Logged out successfully" };
  }
};

// OTP usi email pe jaata hai, isliye email client se lena safe hai:
// verify wahi kar payega jiske paas us inbox ka access hai.
export const verifyEmailAction = async (email: string, otp: string) => {
  try {
    await auth.api.verifyEmailOTP({ body: { email, otp } });
    return { success: true, message: "Email verified!" };
  } catch {
    return { success: false, message: "Invalid or expired code" };
  }
};

export const resendOtpAction = async (email: string) => {
  try {
    await auth.api.sendVerificationOTP({
      body: { email, type: "email-verification" },
    });
    return { success: true, message: "New code sent" };
  } catch {
    return { success: false, message: "Could not send code. Try again later." };
  }
};
