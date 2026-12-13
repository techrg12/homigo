"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { properties } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

// Admin hides a listing from the site, or shows it again.
export const setHiddenAction = async (formData: FormData) => {
  const user = await getCurrentUser();
  const id = z.uuid().safeParse(formData.get("id"));
  if (user?.role !== "admin" || !id.success) return;

  const status = formData.get("hide") === "yes" ? "hidden" : "active";
  await db.update(properties).set({ status }).where(eq(properties.id, id.data));
  revalidatePath("/admin/listings");
};
