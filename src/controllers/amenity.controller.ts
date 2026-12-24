import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Amenity } from "@/models/amenity.model";
import { Hostel } from "@/models/hostel.model";
import {
  createAmenitySchema,
  updateAmenitySchema,
  amenityQuerySchema,
} from "@/validations/amenity.validation";
import { createNamedMasterController } from "@/lib/named-master-controller";
import { apiSuccess } from "@/lib/api-response";
import { createErrorHandler, escapeRegex } from "@/lib/controller-utils";

const controller = createNamedMasterController({
  moduleName: "AmenityController",
  entityLabel: "Amenity",
  responseKey: "amenity",
  model: Amenity,
  s3Folder: "amenities",
  withImage: true,
  createSchema: createAmenitySchema,
  updateSchema: updateAmenitySchema,
  querySchema: amenityQuerySchema,
  checkInUse: async (id) => Boolean(await Hostel.exists({ amenities: id })),
});

const handlePublicError = createErrorHandler(
  "AmenityController",
  "An amenity with this name already exists."
);

export const { list, create, getById, update } = controller;
export const deleteAmenity = controller.remove;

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

    const docs = await Amenity.find(filter)
      .sort({ name: 1 })
      .limit(limit)
      .exec();

    return apiSuccess(
      { items: docs.map(controller.formatDoc) },
      "Public amenities retrieved successfully."
    );
  } catch (error) {
    return handlePublicError(error, "listPublic");
  }
}
