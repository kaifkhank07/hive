import { z } from "zod";
import {
  baseQueryFields,
  imageSchema,
  objectIdSchema,
  seoMetadataSchema,
} from "./common.validation";

export { objectIdSchema, imageSchema, seoMetadataSchema };

export const createCitySchema = z
  .object({
    country: z
      .string()
      .trim()
      .min(1, { message: "Country is required." })
      .max(100, { message: "Country cannot exceed 100 characters." }),
    state: z
      .string()
      .trim()
      .min(1, { message: "State is required." })
      .max(100, { message: "State cannot exceed 100 characters." }),
    city: z
      .string()
      .trim()
      .min(1, { message: "City is required." })
      .max(100, { message: "City cannot exceed 100 characters." }),
    image: imageSchema.optional(),
    sortOrder: z.coerce.number().int().optional().default(0),
    isActive: z.boolean().optional().default(true),
    metadata: seoMetadataSchema.optional(),
  })
  .strict();

export const updateCitySchema = z
  .object({
    country: z
      .string()
      .trim()
      .min(1, "Country cannot be empty.")
      .max(100)
      .optional(),
    state: z
      .string()
      .trim()
      .min(1, "State cannot be empty.")
      .max(100)
      .optional(),
    city: z.string().trim().min(1, "City cannot be empty.").max(100).optional(),
    image: imageSchema.optional().nullable(),
    sortOrder: z.coerce.number().int().optional(),
    isActive: z.boolean().optional(),
    metadata: seoMetadataSchema.optional(),
  })
  .strict()
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update.",
  });

export const cityQuerySchema = z.object({
  ...baseQueryFields,
  country: z.string().trim().optional(),
  state: z.string().trim().optional(),
  sortBy: z.enum(["sortOrder", "city", "createdAt"]).optional(),
  sortOrderDir: z.enum(["asc", "desc"]).optional(),
});
