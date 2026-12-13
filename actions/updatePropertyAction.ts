"use server";

import { and, count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import z from "zod";
import { CreatePropertyInput } from "@/components/type/propertyTypes";
import { db } from "@/db";
import { properties, propertyImages } from "@/db/schemas";
import { createPropertySchema } from "@/lib/schemas/propertiesSchema";
import { getCurrentUser } from "@/lib/session";

// Same rules as create, but new photos are optional.
// status is left out: it is changed from the dashboard
const updatePropertySchema = createPropertySchema.omit({ status: true }).extend({
  images: createPropertySchema.shape.images.element.array(),
});

export const updatePropertyAction = async (id: string, input: CreatePropertyInput, replacePhotos: boolean) => {
  const user = await getCurrentUser();
  if (!user || user.role !== "owner" || !z.uuid().safeParse(id).success) {
    return { success: false, message: "Not allowed" };
  }

  const result = updatePropertySchema.safeParse(input);
  if (!result.success) return { success: false, message: result.error.issues[0].message };

  const { images, listingType, availableFrom, ...rest } = result.data;

  const [property] = await db
    .update(properties)
    .set({
      ...rest,
      listing_type: listingType,
      available_from: availableFrom || null,
      bedrooms: rest.bedrooms || null,
      bathrooms: rest.bathrooms || null,
      floor: rest.floor || null,
      furnishing: rest.furnishing || null,
    })
    .where(and(eq(properties.id, id), eq(properties.owner_id, user.id)))
    .returning({ id: properties.id });
  if (!property) return { success: false, message: "Not allowed" };

  if (images.length > 0) {
    if (replacePhotos) {
      await db.delete(propertyImages).where(eq(propertyImages.property_id, id));
    }
    const [{ total }] = await db
      .select({ total: count() })
      .from(propertyImages)
      .where(eq(propertyImages.property_id, id));
    await db.insert(propertyImages).values(
      images.map((img, i) => ({
        property_id: id,
        image_url: img.image_url,
        public_id: img.public_id,
        order: total + i,
      })),
    );
  }

  revalidatePath("/owner");
  return { success: true, message: "Listing updated" };
};
