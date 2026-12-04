import { index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { properties } from "./properties-schema";

export const propertyImages = pgTable("property_images", {
    id: uuid().defaultRandom().primaryKey(),
    property_id: uuid("property_id").notNull().references(() => properties.id, {
        onDelete: "cascade"
    }),
    image_url: text("image_url").notNull(),
    public_id: text("public_id").notNull(),
    order: integer("order").notNull().default(0),
    created_at: timestamp("created_at").notNull().defaultNow()
}, (t) => [index("property_images_property_idx").on(t.property_id)])