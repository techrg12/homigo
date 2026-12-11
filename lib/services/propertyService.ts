import { PropertyFilter } from "@/components/type/propertyTypes";
import { db } from "@/db";
import {
  enquiries,
  favorites,
  properties,
  propertyImages,
  users,
} from "@/db/schemas";
import { and, count, desc, eq, getTableColumns, ilike, or } from "drizzle-orm";
import { z } from "zod";

export const getProperties = async (filters: PropertyFilter = {}) => {
  const condition = [eq(properties.status, "active")];
  if (filters.type) {
    condition.push(eq(properties.listing_type, filters.type));
  }
  if (filters.city) {
    const cityName = filters.city.replaceAll("-", "");
    condition.push(ilike(properties.city, cityName));
  }
  if (filters.q) {
    const search = or(
      ilike(properties.city, `%${filters.q}%`),
      ilike(properties.locality, `%${filters.q}%`),
    );
    if (search) {
      condition.push(search);
    }
  }
  return db
    .select({
      ...getTableColumns(properties),
      cover: propertyImages.image_url,
    })
    .from(properties)
    .leftJoin(
      propertyImages,
      and(
        eq(propertyImages.property_id, properties.id),
        eq(propertyImages.order, 0),
      ),
    )
    .where(and(...condition))
    .limit(filters.limit ?? 12);
};

export type PropertyListItem = Awaited<
  ReturnType<typeof getProperties>
>[number];

export const getPropertiesById = async (id: string) => {
  // Bad id in the URL (like /properties/abc): return null so the page shows 404 instead of a DB error.
  if (!z.uuid().safeParse(id).success) return null;

  const row = await db
    .select({
      ...getTableColumns(properties),
      ownerFirstName: users.first_name,
      ownerLastName: users.last_name,
    })
    .from(properties)
    .innerJoin(users, eq(users.id, properties.owner_id))
    .where(and(eq(properties.id, id), eq(properties.status, "active")));
  const property = row[0];
  if (!property) return null;

  const images = await db
    .select()
    .from(propertyImages)
    .where(eq(propertyImages.property_id, id))
    .orderBy(propertyImages.order);

  return { ...property, images };
};

export const getCities = async () => {
  return db
    .select({
      city: properties.city,
      total: count(),
    })
    .from(properties)
    .where(eq(properties.status, "active"))
    .groupBy(properties.city)
    .orderBy(desc(count()));
};

// export const getSingleCityData = async (filters: PropertyFilter) => {
//   const condition = [eq(properties.status, "active")];
//   if (filters.city) {
//     const search = or(
//       ilike(properties.city, filters.city),
//     );
//     if (search) {
//       condition.push(search);
//     }
//   }
//   return db.select({
//      ...getTableColumns(properties),
//      cover: propertyImages.image_url
//   })
//   .from(properties)
//   .leftJoin(
//     propertyImages,
//     and(
//         eq(propertyImages.property_id, properties.id),
//         eq(propertyImages.order, 0),
//     )
//   )
//    .where(and(...condition))
//     .limit(filters.limit ?? 12);
// };

export const getOwnerProperties = async (ownerId: string) => {
  const rows = await db
    .select({
      ...getTableColumns(properties),
      cover: propertyImages.image_url,
      enqCount: count(enquiries.id),
    })
    .from(properties)
    .leftJoin(
      propertyImages,
      and(
        eq(propertyImages.property_id, properties.id),
        eq(propertyImages.order, 0),
      ),
    )
    .leftJoin(enquiries, eq(enquiries.property_id, properties.id))
    .where(eq(properties.owner_id, ownerId))
    .groupBy(properties.id, propertyImages.id)
    .orderBy(desc(properties.createdAt));

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return rows.map((row) => ({
    ...row,
    isNewThisWeek: row.createdAt.getTime() >= weekAgo,
  }));
};

export const getSavedProperties = async (userId: string) => {
  return db
    .select({
      ...getTableColumns(properties),
      cover: propertyImages.image_url,
    })
    .from(favorites)
    .innerJoin(properties, eq(favorites.property_id, properties.id))
    .leftJoin(
      propertyImages,
      and(
        eq(propertyImages.property_id, properties.id),
        eq(propertyImages.order, 0),
      ),
    )
    .where(
      and(
        eq(favorites.user_id, userId),
        eq(properties.status, "active"),
      ),
    )
    .orderBy(desc(favorites.created_at));
};