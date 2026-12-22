import { z } from "zod";
import { baseQueryFields, objectIdSchema } from "./common.validation";

export { objectIdSchema };

export const createLocalitySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { message: "Locality name is required." })
      .max(150, { message: "Locality name cannot exceed 150 characters." }),
    city: objectIdSchema,
    isActive: z.boolean().optional().default(true),
  })
  .strict();

export const updateLocalitySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Locality name cannot be empty.")
      .max(150)
      .optional(),
    city: objectIdSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update.",
  });

export const localityQuerySchema = z.object({
  ...baseQueryFields,
  city: objectIdSchema.optional(),
  sortBy: z.enum(["name", "createdAt"]).optional(),
  sortOrderDir: z.enum(["asc", "desc"]).optional(),
});
