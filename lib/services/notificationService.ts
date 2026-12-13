import { and, count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { notifications } from "@/db/schemas";

export const getNotifications = async (userId: string, onlyUnread: boolean) => {
  const condition = [eq(notifications.user_id, userId)];
  if (onlyUnread) condition.push(eq(notifications.is_read, false));
  return db
    .select()
    .from(notifications)
    .where(and(...condition))
    .orderBy(desc(notifications.created_at))
    .limit(50);
};

export const countUnread = async (userId: string) => {
  const [row] = await db
    .select({ total: count() })
    .from(notifications)
    .where(and(eq(notifications.user_id, userId), eq(notifications.is_read, false)));
  return row.total;
};
