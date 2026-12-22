import { Room } from "@/models/room.model";
import { Hostel } from "@/models/hostel.model";
import {
  createRoomSchema,
  updateRoomSchema,
  roomQuerySchema,
} from "@/validations/room.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";

const controller = createNamedMasterController({
  moduleName: "RoomController",
  entityLabel: "Room",
  responseKey: "room",
  model: Room,
  s3Folder: "rooms",
  withImage: true,
  createSchema: createRoomSchema,
  updateSchema: updateRoomSchema,
  querySchema: roomQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ room: id })),
});

export const { list, create, getById, update } = controller;
export const deleteRoom = controller.remove;
