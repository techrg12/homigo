"use server";

import { CreatePropertyInput } from "@/components/type/propertyTypes";
import { db } from "@/db";
import { properties, propertyImages } from "@/db/schemas";
import { auth } from "@/lib/auth";
import { createPropertySchema } from "@/lib/schemas/propertiesSchema";
import { headers } from "next/headers";
import z from "zod";

export const createPropertyAction = async (input: CreatePropertyInput) => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.role !== "owner") {
    return { success: false, message: "Not allowed" };
  }

  const result = createPropertySchema.safeParse(input);
  if (!result.success) {
    return { success: false, errors: z.flattenError(result.error).fieldErrors };
  }

  const { images, listingType, availableFrom, ...rest } = result.data;

  const [property] = await db
    .insert(properties)
    .values({
      ...rest,
      owner_id: session.user.id, // ownerId client se kabhi mat lo
      listing_type: listingType, // zod camelCase, DB key snake_case
      available_from: availableFrom || null,
    })
    .returning({
      id: properties.id,
    });

  await db.insert(propertyImages).values(
    images.map((img, i) => ({
      property_id: property.id,
      image_url: img.image_url,
      public_id: img.public_id,
      order: i,
    })),
  );
  return { success: true, message: "Property added successfully" };
};
