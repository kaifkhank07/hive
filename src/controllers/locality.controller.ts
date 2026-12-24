import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Locality, type ILocalityDocument } from "@/models/locality.model";
import { City, type ICityDocument } from "@/models/city.model";
import { Hostel } from "@/models/hostel.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { generateUniqueSlug } from "@/lib/slug";
import { apiSuccess, AppError } from "@/lib/api-response";
import {
  createLocalitySchema,
  updateLocalitySchema,
  localityQuerySchema,
} from "@/validations/locality.validation";
import type {
  SafeLocality,
  PaginatedLocalitiesResult,
} from "@/types/locality.types";
import { formatSafeCity } from "@/controllers/city.controller";
import { createLogger } from "@/lib/logger";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";

const logger = createLogger("LocalityController");
const handleError = createErrorHandler(
  "LocalityController",
  "A locality with this name already exists in the selected city."
);

function formatSafeLocality(doc: ILocalityDocument): SafeLocality {
  const rawCity = doc.city as unknown;
  const formattedCity =
    rawCity && typeof rawCity === "object" && "_id" in rawCity
      ? formatSafeCity(rawCity as ICityDocument)
      : String(rawCity ?? "");

  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    isActive: doc.isActive ?? true,
    city: formattedCity,
    createdAt: doc.createdAt
      ? doc.createdAt.toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? doc.updatedAt.toISOString()
      : new Date().toISOString(),
  };
}

export async function list(request: NextRequest): Promise<NextResponse> {
  const operation = "list";
  try {
    await authenticateAdmin(request);

    const rawQuery = Object.fromEntries(request.nextUrl.searchParams);
    const { page, limit, search, city, isActive, sortBy, sortOrderDir } =
      localityQuerySchema.parse(rawQuery);

    await connectToDatabase();

    const filter: Record<string, unknown> = {};
    if (city) filter.city = city;
    if (isActive !== undefined) filter.isActive = isActive;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: regex }, { slug: regex }];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    sortOptions[sortBy || "name"] = sortOrderDir === "desc" ? -1 : 1;

    const skip = (page - 1) * limit;

    const [total, docs] = await Promise.all([
      Locality.countDocuments(filter),
      Locality.find(filter)
        .populate("city")
        .collation({ locale: "en", strength: 2 })
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    const result: PaginatedLocalitiesResult = {
      items: docs.map(formatSafeLocality),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Localities retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function create(request: NextRequest): Promise<NextResponse> {
  const operation = "create";
  try {
    await authenticateAdmin(request);

    const body = await request.json().catch(() => null);
    if (!body) throw new AppError("Request body is required.", 400);

    const validated = createLocalitySchema.parse(body);

    await connectToDatabase();

    const cityDoc = await City.findById(validated.city);
    if (!cityDoc) {
      throw new AppError("Selected city does not exist.", 404);
    }

    const slug = await generateUniqueSlug(Locality, validated.name.trim());

    const created = await Locality.create({
      name: validated.name.trim(),
      slug,
      city: validated.city,
      isActive: validated.isActive ?? true,
    });

    await created.populate("city");

    logger.info("Locality created", { operation, id: created._id.toString() });
    return apiSuccess(
      { locality: formatSafeLocality(created) },
      "Locality created successfully.",
      201
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function getById(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "getById";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Locality");

    await connectToDatabase();
    const doc = await Locality.findById(targetId).populate("city");
    if (!doc) throw new AppError("Locality not found.", 404);

    return apiSuccess(
      { locality: formatSafeLocality(doc) },
      "Locality retrieved successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function update(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "update";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Locality");

    const body = await request.json().catch(() => null);
    if (!body) throw new AppError("Request body is required.", 400);

    const validated = updateLocalitySchema.parse(body);

    await connectToDatabase();
    const doc = await Locality.findById(targetId);
    if (!doc) throw new AppError("Locality not found.", 404);

    if (validated.city !== undefined) {
      const cityDoc = await City.findById(validated.city);
      if (!cityDoc) throw new AppError("Selected city does not exist.", 404);
      doc.city = cityDoc._id;
    }

    if (validated.name !== undefined) {
      const nextName = validated.name.trim();
      if (nextName.toLowerCase() !== doc.name.toLowerCase()) {
        doc.slug = await generateUniqueSlug(Locality, nextName, targetId);
      }
      doc.name = nextName;
    }

    if (validated.isActive !== undefined) {
      doc.isActive = validated.isActive;
    }

    await doc.save();
    await doc.populate("city");

    logger.info("Locality updated", { operation, id: targetId });
    return apiSuccess(
      { locality: formatSafeLocality(doc) },
      "Locality updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteLocality(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Locality");

    await connectToDatabase();
    const inUse = await Hostel.exists({ "location.locality": targetId });
    if (inUse) {
      throw new AppError(
        "Cannot delete locality because it is linked to one or more hostels.",
        409
      );
    }

    const doc = await Locality.findByIdAndDelete(targetId);
    if (!doc) throw new AppError("Locality not found.", 404);

    logger.info("Locality deleted", { operation, id: targetId });
    return apiSuccess({ id: targetId }, "Locality deleted successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function listPublic(request: NextRequest): Promise<NextResponse> {
  const operation = "listPublic";
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search")?.trim();
    const cityId =
      searchParams.get("cityId")?.trim() || searchParams.get("city")?.trim();
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") || "100", 10) || 100)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (cityId) filter.city = cityId;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: regex }, { slug: regex }];
    }

    const docs = await Locality.find(filter)
      .populate("city")
      .collation({ locale: "en", strength: 2 })
      .sort({ name: 1 })
      .limit(limit)
      .exec();

    return apiSuccess(
      { items: docs.map(formatSafeLocality) },
      "Public localities retrieved successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}
