import { PropertyFilter } from "@/components/type/propertyTypes";
import { db } from "@/db";
import {
  enquiries,
  favorites,
  properties,
  propertyImages,
  users,
} from "@/db/schemas";
import { and, asc, count, desc, eq, getTableColumns, gte, ilike, inArray, lte, or } from "drizzle-orm";
import { z } from "zod";

const buildConditions = (filters: PropertyFilter) => {
  const condition = [eq(properties.status, "active")];
  if (filters.type) condition.push(eq(properties.listing_type, filters.type));
  if (filters.city) {
    condition.push(ilike(properties.city, filters.city.replaceAll("-", " ")));
  }
  if (filters.q) {
    const search = or(
      ilike(properties.city, `%${filters.q}%`),
      ilike(properties.locality, `%${filters.q}%`),
    );
    if (search) condition.push(search);
  }
  if (filters.categories?.length) {
    condition.push(inArray(properties.category, filters.categories));
  }
  // 4 means "4+"
  if (filters.beds) {
    condition.push(
      filters.beds >= 4 ? gte(properties.bedrooms, 4) : eq(properties.bedrooms, filters.beds),
    );
  }
  if (filters.minPrice) condition.push(gte(properties.price, filters.minPrice));
  if (filters.maxPrice) condition.push(lte(properties.price, filters.maxPrice));
  return and(...condition);
};

export const countProperties = async (filters: PropertyFilter = {}) => {
  const [row] = await db
    .select({ total: count() })
    .from(properties)
    .where(buildConditions(filters));
  return row.total;
};

export const getProperties = async (filters: PropertyFilter = {}) => {
  const order =
    filters.sort === "price_asc"
      ? asc(properties.price)
      : filters.sort === "price_desc"
        ? desc(properties.price)
        : desc(properties.createdAt);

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
    .where(buildConditions(filters))
    .orderBy(order, asc(properties.id))
    .limit(filters.limit ?? 12)
    .offset(filters.offset ?? 0);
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
// Localities with the most listings. Pass a city to limit them to that city.
export const getLocalities = async (city?: string, limit = 4) => {
  return db
    .select({ locality: properties.locality, total: count() })
    .from(properties)
    .where(buildConditions({ city }))
    .groupBy(properties.locality)
    .orderBy(desc(count()), asc(properties.locality))
    .limit(limit);
};
