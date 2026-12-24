import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { City, type ICityDocument } from "@/models/city.model";
import { Locality } from "@/models/locality.model";
import { Institute } from "@/models/institute.model";
import { Hostel } from "@/models/hostel.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { generateUniqueSlug } from "@/lib/slug";
import { apiSuccess, AppError } from "@/lib/api-response";
import {
  createCitySchema,
  updateCitySchema,
  cityQuerySchema,
} from "@/validations/city.validation";
import type {
  SafeCity,
  PaginatedCitiesResult,
  PublicCity,
  PublicCityHostel,
} from "@/types/city.types";
import { createLogger } from "@/lib/logger";
import { safeDeleteS3File, uploadS3File, parseRequestBody } from "@/lib/s3";
import { getMediaUrl } from "@/lib/media";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";

const logger = createLogger("CityController");
const handleError = createErrorHandler(
  "CityController",
  "A city with the same country, state, and name already exists."
);

export function formatSafeCity(doc: ICityDocument): SafeCity {
  return {
    id: doc._id.toString(),
    country: doc.country,
    state: doc.state,
    city: doc.city,
    slug: doc.slug,
    image:
      doc.image && doc.image.publickey
        ? {
          url: doc.image.url || getMediaUrl(doc.image.publickey) || "",
          publickey: doc.image.publickey,
        }
        : undefined,
    sortOrder: doc.sortOrder ?? 0,
    isActive: doc.isActive ?? true,
    metadata: doc.metadata
      ? {
        title: doc.metadata.title,
        description: doc.metadata.description,
        keywords: doc.metadata.keywords,
      }
      : undefined,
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
    const { page, limit, search, country, state, isActive, sortBy, sortOrderDir } =
      cityQuerySchema.parse(rawQuery);

    await connectToDatabase();

    const filter: Record<string, unknown> = {};
    if (country) {
      filter.country = { $regex: new RegExp(`^${escapeRegex(country)}$`, "i") };
    }
    if (state) {
      filter.state = { $regex: new RegExp(`^${escapeRegex(state)}$`, "i") };
    }
    if (isActive !== undefined) {
      filter.isActive = isActive;
    }
    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { city: searchRegex },
        { state: searchRegex },
        { country: searchRegex },
        { slug: searchRegex },
      ];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    const sortField = sortBy || "sortOrder";
    sortOptions[sortField] = sortOrderDir === "desc" ? -1 : 1;
    if (sortField !== "createdAt") {
      sortOptions.createdAt = -1;
    }

    const skip = (page - 1) * limit;

    const [total, docs] = await Promise.all([
      City.countDocuments(filter),
      City.find(filter)
        .collation({ locale: "en", strength: 2 })
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    const result: PaginatedCitiesResult = {
      items: docs.map(formatSafeCity),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Cities retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function create(request: NextRequest): Promise<NextResponse> {
  const operation = "create";
  try {
    await authenticateAdmin(request);

    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    if (body.image) {
      body.image = await uploadS3File(body.image, "cities");
    }

    const validated = createCitySchema.parse(body);

    await connectToDatabase();

    const slug = await generateUniqueSlug(City, validated.city.trim());

    const newCity = new City({
      country: validated.country.trim(),
      state: validated.state.trim(),
      city: validated.city.trim(),
      slug,
      image: validated.image,
      sortOrder: validated.sortOrder ?? 0,
      isActive: validated.isActive ?? true,
      metadata: validated.metadata ?? {},
    });

    await newCity.save();

    logger.info("City created", { operation, id: newCity._id.toString(), slug });
    return apiSuccess(
      { city: formatSafeCity(newCity) },
      "City created successfully.",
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
    const targetId = await resolveIdParam(context.params, "City");

    await connectToDatabase();
    const city = await City.findById(targetId);
    if (!city) {
      throw new AppError("City not found.", 404);
    }

    return apiSuccess(
      { city: formatSafeCity(city) },
      "City retrieved successfully."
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
    const targetId = await resolveIdParam(context.params, "City");

    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    if (body.image !== undefined && body.image !== null) {
      body.image = await uploadS3File(body.image, "cities");
    }

    const validated = updateCitySchema.parse(body);

    await connectToDatabase();
    const city = await City.findById(targetId);
    if (!city) {
      throw new AppError("City not found.", 404);
    }

    const oldImageKey = city.image?.publickey;

    if (validated.country !== undefined) city.country = validated.country.trim();
    if (validated.state !== undefined) city.state = validated.state.trim();
    if (validated.city !== undefined) {
      const nextCity = validated.city.trim();
      if (nextCity.toLowerCase() !== city.city.toLowerCase()) {
        city.slug = await generateUniqueSlug(City, nextCity, targetId);
      }
      city.city = nextCity;
    }
    if (validated.image !== undefined) {
      city.image = validated.image ?? undefined;
    }
    if (validated.sortOrder !== undefined) city.sortOrder = validated.sortOrder;
    if (validated.isActive !== undefined) city.isActive = validated.isActive;
    if (validated.metadata !== undefined) city.metadata = validated.metadata;

    await city.save();

    if (
      validated.image !== undefined &&
      oldImageKey &&
      oldImageKey !== city.image?.publickey
    ) {
      safeDeleteS3File(oldImageKey, targetId).catch((err) => {
        logger.warn("Failed to delete old city image from S3", {
          operation,
          error: String(err),
        });
      });
    }

    logger.info("City updated", { operation, id: targetId });
    return apiSuccess(
      { city: formatSafeCity(city) },
      "City updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteCity(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "City");

    await connectToDatabase();
    const city = await City.findById(targetId);
    if (!city) {
      throw new AppError("City not found.", 404);
    }

    const [localityCount, instituteCount, hostelCount] = await Promise.all([
      Locality.countDocuments({ city: targetId }),
      Institute.countDocuments({ city: targetId }),
      Hostel.countDocuments({ "location.city": targetId }),
    ]);

    if (localityCount > 0 || instituteCount > 0 || hostelCount > 0) {
      throw new AppError(
        "Cannot delete city because it still has linked localities, institutes, or hostels.",
        409
      );
    }

    const imageKey = city.image?.publickey;
    await City.findByIdAndDelete(targetId);

    if (imageKey) {
      safeDeleteS3File(imageKey, targetId).catch((err) => {
        logger.warn("Failed to delete city image from S3", {
          operation,
          error: String(err),
        });
      });
    }

    logger.info("City deleted", { operation, id: targetId });
    return apiSuccess({ id: targetId }, "City deleted successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function listPublic(request: NextRequest): Promise<NextResponse> {
  const operation = "listPublic";
  try {
    const search = request.nextUrl.searchParams.get("search")?.trim();
    const limit = Math.min(
      100,
      Math.max(1, parseInt(request.nextUrl.searchParams.get("limit") || "50", 10) || 50)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ city: regex }, { state: regex }, { country: regex }];
    }

    const docs = await City.find(filter)
      .sort({ sortOrder: 1, city: 1 })
      .limit(limit)
      .exec();

    const cityIds = docs.map((doc) => doc._id);
    const activeHostels =
      cityIds.length > 0
        ? await Hostel.find({
          isActive: true,
          "location.city": { $in: cityIds },
        })
          .select("title slug location.city")
          .sort({ title: 1 })
          .lean()
          .exec()
        : [];

    const hostelsByCity = new Map<string, PublicCityHostel[]>();
    for (const hostel of activeHostels) {
      const cityKey = hostel.location?.city?.toString();
      if (!cityKey) continue;
      const list = hostelsByCity.get(cityKey) ?? [];
      list.push({ name: hostel.title, slug: hostel.slug });
      hostelsByCity.set(cityKey, list);
    }

    const items: PublicCity[] = docs.map((doc) => {
      const cityHostels = hostelsByCity.get(doc._id.toString()) ?? [];
      return {
        id: doc._id.toString(),
        name: doc.city,
        slug: doc.slug,
        state: doc.state,
        country: doc.country,
        image:
          doc.image && doc.image.publickey
            ? {
              url: doc.image.url || getMediaUrl(doc.image.publickey) || "",
              publickey: doc.image.publickey,
            }
            : undefined,
        hostelCount: cityHostels.length,
        hostels: cityHostels,
      };
    });

    return apiSuccess({ items }, "Public cities retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}
