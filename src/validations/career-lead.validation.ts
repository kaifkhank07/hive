import { z } from "zod";
import { imageSchema, objectIdSchema } from "./common.validation";
import { CAREER_LEAD_STATUSES } from "@/types/career-lead.types";

export { objectIdSchema };

export const careerLeadStatusSchema = z.enum(CAREER_LEAD_STATUSES);

export const createCareerLeadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { message: "Full name is required." })
      .max(100, { message: "Full name cannot exceed 100 characters." }),
    email: z
      .string()
      .trim()
      .min(1, { message: "Email is required." })
      .max(255, { message: "Email cannot exceed 255 characters." })
      .email({ message: "Please provide a valid email address." })
      .toLowerCase(),
    vacancy: objectIdSchema,
    resume: imageSchema,
    status: careerLeadStatusSchema.optional().default("new"),
  })
  .strict();

export const updateCareerLeadSchema = z
  .object({
    status: careerLeadStatusSchema,
  })
  .strict();

export const careerLeadQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().int().min(1, "Page must be greater than or equal to 1.")),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(
      z
        .number()
        .int()
        .min(1, "Limit must be at least 1.")
        .max(100, "Limit cannot exceed 100 items per page.")
    ),
  status: z.enum(["new", "read", "complete", "all"]).optional(),
  vacancy: objectIdSchema.optional(),
  search: z.string().trim().optional(),
  sortBy: z.enum(["createdAt", "name", "status"]).optional(),
  sortOrderDir: z.enum(["asc", "desc"]).optional(),
});
