"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schemas";
import { auth } from "@/lib/auth";
import { getCurrentUser } from "@/lib/session";

const profileSchema = z.object({
  first_name: z.string().trim().min(1, "Enter your first name").max(50),
  last_name: z.string().trim().min(1, "Enter your last name").max(50),
  phone: z.string().trim().regex(/^(\d{10})?$/, "Enter a 10-digit mobile number"),
});

export const updateProfileAction = async (input: z.input<typeof profileSchema>) => {
  const user = await getCurrentUser();
  if (!user) return { success: false, message: "Please log in" };

  const result = profileSchema.safeParse(input);
  if (!result.success) return { success: false, message: result.error.issues[0].message };
  const { first_name, last_name, phone } = result.data;
  const fullPhone = phone ? `+91${phone}` : null;

  if (fullPhone) {
    const [taken] = await db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.phone, fullPhone), ne(users.id, user.id)));
    if (taken) return { success: false, message: "Phone already registered" };
  }

  await db
    .update(users)
    .set({ first_name, last_name, name: `${first_name} ${last_name}`, phone: fullPhone })
    .where(eq(users.id, user.id));
  revalidatePath("/profile");
  return { success: true, message: "Profile updated" };
};

export const changePasswordAction = async (currentPassword: string, newPassword: string) => {
  if (newPassword.length < 8) {
    return { success: false, message: "New password needs at least 8 characters" };
  }
  try {
    await auth.api.changePassword({
      body: { currentPassword, newPassword, revokeOtherSessions: true },
      headers: await headers(),
    });
    return { success: true, message: "Password changed" };
  } catch {
    return { success: false, message: "Current password is wrong" };
  }
};
