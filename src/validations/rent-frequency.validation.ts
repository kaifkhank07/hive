import {
  createNamedMasterSchemas,
  objectIdSchema,
} from "./common.validation";

export { objectIdSchema };

const { createSchema, updateSchema, querySchema } = createNamedMasterSchemas(
  "Rent frequency",
  { withImage: false }
);

export const createRentFrequencySchema = createSchema;
export const updateRentFrequencySchema = updateSchema;
export const rentFrequencyQuerySchema = querySchema;
