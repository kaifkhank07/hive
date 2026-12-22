import {
  createNamedMasterSchemas,
  objectIdSchema,
} from "./common.validation";

export { objectIdSchema };

const { createSchema, updateSchema, querySchema } = createNamedMasterSchemas(
  "Amenity",
  { withImage: true }
);

export const createAmenitySchema = createSchema;
export const updateAmenitySchema = updateSchema;
export const amenityQuerySchema = querySchema;
