import { boolean, index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./auth-schema";
import { properties } from "./properties-schema";

export const enquiries = pgTable("enquiries", {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id").notNull()
     .references(() => users.id, {
        onDelete: "cascade"
     }),
    property_id: uuid("property_id").notNull()
    .references(() => properties.id, {
        onDelete: "cascade"
    }),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    message: varchar("message", {
        length: 500
    }).notNull(),
    is_read: boolean("is_read").notNull().default(false),
    created_at: timestamp("created_at").notNull().defaultNow()
},(table) => [
    index("enquiries_user_idx").on(table.user_id),
    index("enquiries_property_idx").on(table.property_id)
])