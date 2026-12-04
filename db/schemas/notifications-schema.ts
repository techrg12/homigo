import { boolean, index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./auth-schema";

export const notifications = pgTable("notifications", {

    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id").notNull()
    .references(() => users.id, {
        onDelete: "cascade"
    }),
    kind: text("kind").notNull(),
    title: text("title").notNull(),
    is_read: boolean("is_read").notNull().default(false),
    href: text("href").notNull(),
    created_at: timestamp("created_at").notNull().defaultNow()
},(table) => [
   index("notifications_user_created_idx").on(table.user_id, table.created_at)
])