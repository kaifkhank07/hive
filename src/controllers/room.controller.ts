import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Room } from "@/models/room.model";
import { Hostel } from "@/models/hostel.model";
import {
  createRoomSchema,
  updateRoomSchema,
  roomQuerySchema,
} from "@/validations/room.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";
import { apiSuccess } from "@/lib/api-response";
import { createErrorHandler, escapeRegex } from "@/lib/controller-utils";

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

const handlePublicError = createErrorHandler(
  "RoomController",
  "A room with this name already exists."
);

export const { list, create, getById, update } = controller;
export const deleteRoom = controller.remove;

export async function listPublic(request: NextRequest): Promise<NextResponse> {
  try {
    const search = request.nextUrl.searchParams.get("search")?.trim();
    const limit = Math.min(
      100,
      Math.max(1, parseInt(request.nextUrl.searchParams.get("limit") || "100", 10) || 100)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (search) {
      filter.name = { $regex: new RegExp(escapeRegex(search), "i") };
    }

    const docs = await Room.find(filter)
      .sort({ name: 1 })
      .limit(limit)
      .exec();

    return apiSuccess(
      { items: docs.map(controller.formatDoc) },
      "Public rooms retrieved successfully."
    );
  } catch (error) {
    return handlePublicError(error, "listPublic");
  }
}
