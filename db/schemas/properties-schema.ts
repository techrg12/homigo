import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  date,
  boolean,
  text,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";
import { users } from "./auth-schema";

export const listingTypeEnum = pgEnum("listing_type", ["sale", "rent"]);
export const statusEnum = pgEnum("property_status", [
  "draft",
  "active",
  "rented",
  "sold",
  "hidden",
]);

export const properties = pgTable("properties", {
  id: uuid("id").defaultRandom().primaryKey(),
  owner_id: uuid("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),  //This is foreign key
  title: varchar("title", {
    length: 255,
  }).notNull(),
  listing_type: listingTypeEnum("listing_type").notNull(),
  category: varchar("category", {
    length: 255,
  }).notNull(),
  city: varchar("city", {
    length: 255,
  }).notNull(),
  locality: varchar("locality", {
    length: 255,
  }).notNull(),
  address: varchar("address", {
    length: 255,
  }).notNull(),
  pincode: varchar("pincode", {
    length: 8,
  }).notNull(),
  bedrooms: integer("bedrooms"),
  bathrooms: integer("bathrooms"),
  area: integer("area").notNull(),
  floor: varchar("floor", {
    length: 50,
  }),
  facing: varchar("facing", {
    length: 255,
  }).notNull(),
  furnishing: varchar("furnishing", {
    length: 255,
  }),
  amenities: text("amenities").array().notNull().default([]),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  available_from: date("available_from"),
  negotiable: boolean("negotiable").notNull().default(false),
  status: statusEnum("status").notNull().default("draft"),
  views: integer("views").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
}, (table) => [
  index("properties_owner_idx").on(table.owner_id),
  index("properties_city_idx").on(table.city),
]);