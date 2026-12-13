import { and, count, desc, eq, getTableColumns, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, properties, users } from "@/db/schemas";

export const getAdminStats = async () => {
  const [userRow] = await db.select({ total: count() }).from(users);
  const [activeRow] = await db.select({ total: count() }).from(properties).where(eq(properties.status, "active"));
  const [hiddenRow] = await db.select({ total: count() }).from(properties).where(eq(properties.status, "hidden"));
  const [enquiryRow] = await db.select({ total: count() }).from(enquiries);
  return { users: userRow.total, active: activeRow.total, hidden: hiddenRow.total, enquiries: enquiryRow.total };
};

export const getAdminListings = async (status: "active" | "hidden" | undefined, q: string) => {
  const condition = [];
  if (status) condition.push(eq(properties.status, status));
  if (q) condition.push(or(ilike(properties.title, `%${q}%`), ilike(users.name, `%${q}%`)));
  return db
    .select({ ...getTableColumns(properties), ownerName: users.name })
    .from(properties)
    .innerJoin(users, eq(users.id, properties.owner_id))
    .where(and(...condition))
    .orderBy(desc(properties.createdAt))
    .limit(100);
};

export const getAdminUsers = async (role: string, q: string) => {
  const condition = [];
  if (role) condition.push(eq(users.role, role));
  if (q) condition.push(or(ilike(users.name, `%${q}%`), ilike(users.email, `%${q}%`)));
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
      listings: count(properties.id),
    })
    .from(users)
    .leftJoin(properties, eq(properties.owner_id, users.id))
    .where(and(...condition))
    .groupBy(users.id)
    .orderBy(desc(users.createdAt))
    .limit(100);
};
