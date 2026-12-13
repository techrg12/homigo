"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { enquiries, notifications, properties } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

const enquirySchema = z.object({
  propertyId: z.uuid(),
  name: z.string().trim().min(2, "Enter your name").max(100),
  phone: z.string().trim().regex(/^\d{10}$/, "Enter a 10-digit mobile number"),
  message: z.string().trim().min(5, "Write a short message").max(500),
});

export const sendEnquiryAction = async (input: z.input<typeof enquirySchema>) => {
  const user = await getCurrentUser();
  if (!user) return { success: false, message: "Please log in first" };

  const result = enquirySchema.safeParse(input);
  if (!result.success) return { success: false, message: result.error.issues[0].message };
  const { propertyId, ...data } = result.data;

  const [property] = await db
    .select({ owner_id: properties.owner_id, title: properties.title })
    .from(properties)
    .where(and(eq(properties.id, propertyId), eq(properties.status, "active")));
  if (!property) return { success: false, message: "This listing is no longer available" };
  if (property.owner_id === user.id) return { success: false, message: "This is your own listing" };

  const [pending] = await db
    .select({ id: enquiries.id })
    .from(enquiries)
    .where(and(eq(enquiries.user_id, user.id), eq(enquiries.property_id, propertyId), eq(enquiries.is_read, false)));
  if (pending) return { success: false, message: "You have already sent an enquiry for this home" };

  await db.insert(enquiries).values({ ...data, user_id: user.id, property_id: propertyId });
  await db.insert(notifications).values({
    user_id: property.owner_id,
    kind: "enquiry",
    title: `${data.name} sent an enquiry for ${property.title}`,
    href: "/owner/enquiries",
  });
  revalidatePath("/enquiries");
  revalidatePath("/owner/enquiries");
  return { success: true, message: "Enquiry sent" };
};

export const markEnquiryReadAction = async (formData: FormData) => {
  const user = await getCurrentUser();
  const id = z.uuid().safeParse(formData.get("id"));
  if (!user || !id.success) return;

  // Check that the enquiry is on this owner's property.
  const [row] = await db
    .select({ owner_id: properties.owner_id })
    .from(enquiries)
    .innerJoin(properties, eq(properties.id, enquiries.property_id))
    .where(eq(enquiries.id, id.data));
  if (row?.owner_id !== user.id) return;

  await db.update(enquiries).set({ is_read: true }).where(eq(enquiries.id, id.data));
  revalidatePath("/owner/enquiries");
};
