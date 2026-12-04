import {
  createPropertySchema,
  propertiesSchema,
} from "@/lib/schemas/propertiesSchema";
import z from "zod";

export interface PropertyFormValues {
  listingType: "sale" | "rent";
  category: string;
  title: string;
  city: string;
  locality: string;
  address: string;
  pincode: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  floor: string;
  facing: string;
  furnishing: string;
  amenities: string[];
  description: string;
  price: string;
  availableFrom: string;
  negotiable: boolean;
}

export interface PropertyFormProps {
  mode: "create" | "edit";
  initial?: Partial<PropertyFormValues>;
}

export interface PropertyFilter {
  city?: string;
  type?: "sale" | "rent";
  limit?: number;
  q?: string;
}

// Form values before validation (strings from inputs) and after (numbers, defaults filled).
export type PropertyFormInput = z.input<typeof propertiesSchema>;
export type PropertyFormData = z.output<typeof propertiesSchema>;

export type CreatePropertyInput = z.input<typeof createPropertySchema>;
