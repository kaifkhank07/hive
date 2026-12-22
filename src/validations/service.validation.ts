import {
  createNamedMasterSchemas,
  objectIdSchema,
} from "./common.validation";

export { objectIdSchema };

const { createSchema, updateSchema, querySchema } = createNamedMasterSchemas(
  "Service",
  { withImage: true }
);

export const createServiceSchema = createSchema;
export const updateServiceSchema = updateSchema;
export const serviceQuerySchema = querySchema;
