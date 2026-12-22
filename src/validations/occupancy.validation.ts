import {
  createNamedMasterSchemas,
  objectIdSchema,
} from "./common.validation";

export { objectIdSchema };

const { createSchema, updateSchema, querySchema } = createNamedMasterSchemas(
  "Occupancy",
  { withImage: true }
);

export const createOccupancySchema = createSchema;
export const updateOccupancySchema = updateSchema;
export const occupancyQuerySchema = querySchema;
