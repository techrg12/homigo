"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { properties } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

// Publish / relist a listing, or mark it sold or rented.
export const setListingStatusAction = async (formData: FormData) => {
  const user = await getCurrentUser();
  const id = z.uuid().safeParse(formData.get("id"));
  const status = z.enum(["active", "sold", "rented"]).safeParse(formData.get("status"));
  if (!user || user.role !== "owner" || !id.success || !status.success) return;

  await db
    .update(properties)
    .set({ status: status.data })
    .where(
      and(
        eq(properties.id, id.data),
        eq(properties.owner_id, user.id),
        ne(properties.status, "hidden"), // hidden by admin
      ),
    );
  revalidatePath("/owner");
};
