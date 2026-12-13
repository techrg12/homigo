import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, favorites, properties } from "@/db/schemas";

export const getSavedIds = async (userId?: string) => {
  if (!userId) return [];
  const rows = await db
    .select({ id: favorites.property_id })
    .from(favorites)
    .where(eq(favorites.user_id, userId));
  return rows.map((row) => row.id);
};

const columns = {
  id: enquiries.id,
  name: enquiries.name,
  phone: enquiries.phone,
  message: enquiries.message,
  isRead: enquiries.is_read,
  createdAt: enquiries.created_at,
  propertyId: properties.id,
  title: properties.title,
  locality: properties.locality,
  city: properties.city,
};

export const getOwnerEnquiries = async (ownerId: string) =>
  db.select(columns).from(enquiries)
    .innerJoin(properties, eq(properties.id, enquiries.property_id))
    .where(eq(properties.owner_id, ownerId))
    .orderBy(desc(enquiries.created_at));

export const getSentEnquiries = async (userId: string) =>
  db.select(columns).from(enquiries)
    .innerJoin(properties, eq(properties.id, enquiries.property_id))
    .where(eq(enquiries.user_id, userId))
    .orderBy(desc(enquiries.created_at));
