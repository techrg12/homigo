CREATE TYPE "public"."listing_type" AS ENUM('sale', 'rent');--> statement-breakpoint
CREATE TYPE "public"."property_status" AS ENUM('draft', 'active', 'rented', 'sold', 'hidden');--> statement-breakpoint
CREATE TABLE "properties" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" uuid NOT NULL,
	"title" varchar(255) NOT NULL,
	"listing_type" "listing_type" NOT NULL,
	"category" varchar(255) NOT NULL,
	"city" varchar(255) NOT NULL,
	"locality" varchar(255) NOT NULL,
	"address" varchar(255) NOT NULL,
	"pincode" varchar(8) NOT NULL,
	"bedrooms" integer,
	"bathrooms" integer,
	"area" integer NOT NULL,
	"floor" varchar(50),
	"facing" varchar(255) NOT NULL,
	"furnishing" varchar(255),
	"amenities" text[] DEFAULT '{}' NOT NULL,
	"description" text NOT NULL,
	"price" integer NOT NULL,
	"available_from" date,
	"negotiable" boolean DEFAULT false NOT NULL,
	"status" "property_status" DEFAULT 'draft' NOT NULL,
	"views" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "properties" ADD CONSTRAINT "properties_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "properties_owner_idx" ON "properties" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "properties_city_idx" ON "properties" USING btree ("city");