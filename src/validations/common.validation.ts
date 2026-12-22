import { z } from "zod";

export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid ID format." });

export const imageSchema = z.object({
  url: z.string().trim().min(1, { message: "Image URL is required." }),
  publickey: z
    .string()
    .trim()
    .min(1, { message: "Image publickey is required." }),
});

export const seoMetadataSchema = z.object({
  title: z
    .string()
    .trim()
    .max(200, "Title cannot exceed 200 characters")
    .optional(),
  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
  keywords: z.array(z.string().trim().min(1)).optional(),
});

export const baseQueryFields = {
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
  search: z.string().trim().optional(),
  isActive: z
    .string()
    .optional()
    .transform((val) => {
      if (val === undefined || val === "") return undefined;
      if (val === "true") return true;
      if (val === "false") return false;
      return undefined;
    }),
};

export function createNamedMasterSchemas(
  entityLabel: string,
  options: { withImage?: boolean; maxLen?: number } = {}
) {
  const { withImage = true, maxLen = 100 } = options;

  const createSchema = z
    .object({
      name: z
        .string()
        .trim()
        .min(1, { message: `${entityLabel} name is required.` })
        .max(maxLen, {
          message: `${entityLabel} name cannot exceed ${maxLen} characters.`,
        }),
      ...(withImage ? { image: imageSchema.optional() } : {}),
      isActive: z.boolean().optional().default(true),
    })
    .strict();

  const updateSchema = z
    .object({
      name: z
        .string()
        .trim()
        .min(1, `${entityLabel} name cannot be empty.`)
        .max(maxLen)
        .optional(),
      ...(withImage ? { image: imageSchema.optional().nullable() } : {}),
      isActive: z.boolean().optional(),
    })
    .strict()
    .refine((data) => Object.values(data).some((val) => val !== undefined), {
      message: "At least one field must be provided for update.",
    });

  const querySchema = z.object({
    ...baseQueryFields,
    sortBy: z.enum(["name", "createdAt"]).optional(),
    sortOrderDir: z.enum(["asc", "desc"]).optional(),
  });

  return {
    createSchema: createSchema as z.ZodType<{
      name: string;
      image?: z.infer<typeof imageSchema>;
      isActive: boolean;
    }>,
    updateSchema: updateSchema as z.ZodType<{
      name?: string;
      image?: z.infer<typeof imageSchema> | null;
      isActive?: boolean;
    }>,
    querySchema,
  };
}
