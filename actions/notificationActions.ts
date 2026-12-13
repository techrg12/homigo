"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { notifications } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

export const markAllReadAction = async () => {
  const user = await getCurrentUser();
  if (!user) return;
  await db.update(notifications).set({ is_read: true }).where(eq(notifications.user_id, user.id));
  revalidatePath("/notifications");
};
