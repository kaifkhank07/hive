import { z } from "zod";
import { baseQueryFields, imageSchema, objectIdSchema } from "./common.validation";

export { objectIdSchema };

export const createInstituteSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { message: "Institute name is required." })
      .max(200, { message: "Institute name cannot exceed 200 characters." }),
    city: objectIdSchema,
    image: imageSchema.optional(),
    isActive: z.boolean().optional().default(true),
  })
  .strict();

export const updateInstituteSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Institute name cannot be empty.")
      .max(200)
      .optional(),
    city: objectIdSchema.optional(),
    image: imageSchema.optional().nullable(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update.",
  });

export const instituteQuerySchema = z.object({
  ...baseQueryFields,
  city: objectIdSchema.optional(),
  sortBy: z.enum(["name", "createdAt"]).optional(),
  sortOrderDir: z.enum(["asc", "desc"]).optional(),
});
