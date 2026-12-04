"use server";

import { db } from "@/db";
import { users } from "@/db/schemas";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const sendOwnerOtpAction = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return { success: false, message: "Please log in" };
  }
  if (session.user.role === "owner") {
    return { success: false, message: "You are already an owner" };
  }
  await auth.api.sendVerificationOTP({
    body: {
      email: session.user.email,
      type: "email-verification",
    },
  });
  return { success: true };
};

export const verifyOwnerOtpAction = async (otp: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || session.user.role !== "user") {
    return { success: false, message: "Please log in" };
  }

  try {
    await auth.api.verifyEmailOTP({
      body: { email: session.user.email, otp },
    });
  } catch {
    return { success: false, message: "Invalid or expired OTP" };
  }
  await db
    .update(users)
    .set({ role: "owner" })
    .where(eq(users.id, session.user.id));
  redirect("/post-properties");
};

export const becomeOwnerAction = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return { success: false, message: "Please log in" };
  }
  if (session.user.role !== "user") {
    return { success: false, message: "Not allowed" };
  }
  await db
    .update(users)
    .set({ role: "owner" })
    .where(eq(users.id, session.user.id));
  return { success: true, message: "Your profile is updated to owner" };
};
