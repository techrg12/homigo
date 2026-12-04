import { z } from "zod";

export const propertiesSchema = z.object({
  // Basics
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .min(5, "Title is too short")
    .max(255, "Maximum 255 characters"),
  listingType: z.enum(["sale", "rent"], { error: "Choose sell or rent" }),
  category: z.enum(["flat", "house", "villa", "plot", "office", "pg"], {
    error: "Choose a property type",
  }),

  // Location
  city: z.string().trim().min(1, "City is required"),
  locality: z.string().trim().min(1, "Locality is required"),
  address: z.string().trim().min(1, "Address is required"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a 6-digit pincode"),

  // Details
  // z.coerce.number() turns the input's text ("2") into a number (2).
  // An empty box becomes 0, which works as "none" for bedrooms/bathrooms.
  bedrooms: z.coerce.number().min(0, "Can't be negative").optional(),
  bathrooms: z.coerce.number().min(0, "Can't be negative").optional(),
  area: z.coerce.number().min(1, "Area is required"),
  floor: z.string().trim().optional(),
  facing: z.enum(["East", "West", "North", "South"], {
    error: "Choose a facing",
  }),
  furnishing: z.string().optional(),
  amenities: z.array(z.string()),
  description: z.string().trim().min(20, "Write at least 20 characters"),

  // Price (in rupees: 85 L = 8500000)
  price: z.coerce.number().min(1, "Price is required"),
  negotiable: z.boolean(),
  availableFrom: z.string().optional(),

  // "Save as draft" sends draft, "Publish listing" sends active
  status: z.enum(["draft", "active"]),
});

export const createPropertySchema = propertiesSchema.extend({
  images: z
    .array(
      z.object({
        image_url: z
          .url()
          .startsWith("https://res.cloudinary.com/", "Invalid image URL"),
        public_id: z.string().min(1),
      }),
    )
    .min(1, "Add at least one image"),
});
