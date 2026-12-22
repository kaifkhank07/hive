import {
  createNamedMasterSchemas,
  objectIdSchema,
} from "./common.validation";

export { objectIdSchema };

const { createSchema, updateSchema, querySchema } = createNamedMasterSchemas(
  "Room",
  { withImage: true }
);

export const createRoomSchema = createSchema;
export const updateRoomSchema = updateSchema;
export const roomQuerySchema = querySchema;
