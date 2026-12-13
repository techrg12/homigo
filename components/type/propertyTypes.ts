import {
  createPropertySchema,
  propertiesSchema,
} from "@/lib/schemas/propertiesSchema";
import z from "zod";

export interface PropertyFormProps {
  mode: "create" | "edit";
  propertyId?: string;
  initial?: Partial<PropertyFormInput>;
}

export interface PropertyFilter {
  city?: string;
  type?: "sale" | "rent";
  limit?: number;
  q?: string;
  categories?: string[];
  beds?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price_asc" | "price_desc";
  offset?: number;
}

// Form values before validation (strings from inputs) and after (numbers, defaults filled).
export type PropertyFormInput = z.input<typeof propertiesSchema>;
export type PropertyFormData = z.output<typeof propertiesSchema>;

export type CreatePropertyInput = z.input<typeof createPropertySchema>;
