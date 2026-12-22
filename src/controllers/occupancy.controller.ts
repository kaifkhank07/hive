import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Occupancy } from "@/models/occupancy.model";
import { Hostel } from "@/models/hostel.model";
import {
  createOccupancySchema,
  updateOccupancySchema,
  occupancyQuerySchema,
} from "@/validations/occupancy.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";
import { apiSuccess } from "@/lib/api-response";
import { createErrorHandler, escapeRegex } from "@/lib/controller-utils";

const controller = createNamedMasterController({
  moduleName: "OccupancyController",
  entityLabel: "Occupancy",
  responseKey: "occupancy",
  model: Occupancy,
  s3Folder: "occupancies",
  withImage: true,
  createSchema: createOccupancySchema,
  updateSchema: updateOccupancySchema,
  querySchema: occupancyQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ occupancy: id })),
});

const handlePublicError = createErrorHandler(
  "OccupancyController",
  "An occupancy with this name already exists."
);

export const { list, create, getById, update } = controller;
export const deleteOccupancy = controller.remove;

export async function listPublic(request: NextRequest): Promise<NextResponse> {
  try {
    const search = request.nextUrl.searchParams.get("search")?.trim();
    const limit = Math.min(
      100,
      Math.max(1, parseInt(request.nextUrl.searchParams.get("limit") || "50", 10) || 50)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (search) {
      filter.name = { $regex: new RegExp(escapeRegex(search), "i") };
    }

    const docs = await Occupancy.find(filter)
      .sort({ name: 1 })
      .limit(limit)
      .exec();

    return apiSuccess(
      { items: docs.map(controller.formatDoc) },
      "Public occupancies retrieved successfully."
    );
  } catch (error) {
    return handlePublicError(error, "listPublic");
  }
}
