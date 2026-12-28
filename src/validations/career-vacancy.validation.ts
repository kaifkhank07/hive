import { z } from "zod";
import { baseQueryFields, objectIdSchema } from "./common.validation";

export { objectIdSchema };

const locationsArraySchema = z
  .array(objectIdSchema)
  .min(1, { message: "At least one location (city) is required." })
  .transform((val) => Array.from(new Set(val)));

export const createCareerVacancySchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, { message: "Vacancy title is required." })
      .max(150, { message: "Vacancy title cannot exceed 150 characters." }),
    locations: locationsArraySchema,
    summary: z
      .string()
      .trim()
      .min(1, { message: "Vacancy summary is required." })
      .max(2000, { message: "Vacancy summary cannot exceed 2000 characters." }),
    sortOrder: z.number().int().min(0).optional().default(0),
    isActive: z.boolean().optional().default(true),
  })
  .strict();

export const updateCareerVacancySchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, { message: "Vacancy title cannot be empty." })
      .max(150, { message: "Vacancy title cannot exceed 150 characters." })
      .optional(),
    locations: locationsArraySchema.optional(),
    summary: z
      .string()
      .trim()
      .min(1, { message: "Vacancy summary cannot be empty." })
      .max(2000, { message: "Vacancy summary cannot exceed 2000 characters." })
      .optional(),
    sortOrder: z.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update.",
  });

export const careerVacancyQuerySchema = z.object({
  ...baseQueryFields,
  sortBy: z.enum(["sortOrder", "title", "createdAt"]).optional(),
  sortOrderDir: z.enum(["asc", "desc"]).optional(),
});
