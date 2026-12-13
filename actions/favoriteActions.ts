"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { favorites } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

export const setFavoriteAction = async (propertyId: string, saved: boolean) => {
  const user = await getCurrentUser();
  if (!user || !z.uuid().safeParse(propertyId).success) return { success: false };

  if (saved) {
    await db.insert(favorites).values({ user_id: user.id, property_id: propertyId }).onConflictDoNothing();
  } else {
    await db.delete(favorites).where(and(eq(favorites.user_id, user.id), eq(favorites.property_id, propertyId)));
  }
  revalidatePath("/saved");
  return { success: true };
};

// Used by the Remove button on the compare page.
export const removeFavoriteAction = async (formData: FormData) => {
  await setFavoriteAction(String(formData.get("id")), false);
  revalidatePath("/compare");
};
