import { NextRequest, NextResponse } from "next/server";
import type mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import { Institute, type IInstituteDocument } from "@/models/institute.model";
import { City, type ICityDocument } from "@/models/city.model";
import { Hostel } from "@/models/hostel.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { generateUniqueSlug } from "@/lib/slug";
import { apiSuccess, AppError } from "@/lib/api-response";
import {
  createInstituteSchema,
  updateInstituteSchema,
  instituteQuerySchema,
} from "@/validations/institute.validation";
import type {
  SafeInstitute,
  PaginatedInstitutesResult,
  PublicInstitute,
} from "@/types/institute.types";
import { formatSafeCity } from "@/controllers/city.controller";
import { createLogger } from "@/lib/logger";
import { safeDeleteS3File, uploadS3File, parseRequestBody } from "@/lib/s3";
import { getMediaUrl } from "@/lib/media";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";

const logger = createLogger("InstituteController");
const handleError = createErrorHandler(
  "InstituteController",
  "An institute with this name already exists in the selected city."
);

function formatSafeInstitute(doc: IInstituteDocument): SafeInstitute {
  const rawCity = doc.city as unknown;
  const formattedCity =
    rawCity && typeof rawCity === "object" && "_id" in rawCity
      ? formatSafeCity(rawCity as ICityDocument)
      : String(rawCity ?? "");

  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    image:
      doc.image && doc.image.publickey
        ? {
            url: doc.image.url || getMediaUrl(doc.image.publickey) || "",
            publickey: doc.image.publickey,
          }
        : undefined,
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
      instituteQuerySchema.parse(rawQuery);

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
      Institute.countDocuments(filter),
      Institute.find(filter)
        .populate("city")
        .collation({ locale: "en", strength: 2 })
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    const result: PaginatedInstitutesResult = {
      items: docs.map(formatSafeInstitute),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Institutes retrieved successfully.");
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
      body.image = await uploadS3File(body.image, "institutes");
    }

    const validated = createInstituteSchema.parse(body);

    await connectToDatabase();

    const cityDoc = await City.findById(validated.city);
    if (!cityDoc) {
      throw new AppError("Selected city does not exist.", 404);
    }

    const slug = await generateUniqueSlug(Institute, validated.name.trim());

    const created = await Institute.create({
      name: validated.name.trim(),
      slug,
      city: validated.city,
      image: validated.image,
      isActive: validated.isActive ?? true,
    });

    await created.populate("city");

    logger.info("Institute created", { operation, id: created._id.toString() });
    return apiSuccess(
      { institute: formatSafeInstitute(created) },
      "Institute created successfully.",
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
    const targetId = await resolveIdParam(context.params, "Institute");

    await connectToDatabase();
    const doc = await Institute.findById(targetId).populate("city");
    if (!doc) throw new AppError("Institute not found.", 404);

    return apiSuccess(
      { institute: formatSafeInstitute(doc) },
      "Institute retrieved successfully."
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
    const targetId = await resolveIdParam(context.params, "Institute");

    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    if (body.image !== undefined && body.image !== null) {
      body.image = await uploadS3File(body.image, "institutes");
    }

    const validated = updateInstituteSchema.parse(body);

    await connectToDatabase();
    const doc = await Institute.findById(targetId);
    if (!doc) throw new AppError("Institute not found.", 404);

    const oldImageKey = doc.image?.publickey;

    if (validated.city !== undefined) {
      const cityDoc = await City.findById(validated.city);
      if (!cityDoc) throw new AppError("Selected city does not exist.", 404);
      doc.city = cityDoc._id;
    }

    if (validated.name !== undefined) {
      const nextName = validated.name.trim();
      if (nextName.toLowerCase() !== doc.name.toLowerCase()) {
        doc.slug = await generateUniqueSlug(Institute, nextName, targetId);
      }
      doc.name = nextName;
    }

    if (validated.image !== undefined) {
      doc.image = validated.image ?? undefined;
    }

    if (validated.isActive !== undefined) {
      doc.isActive = validated.isActive;
    }

    await doc.save();
    await doc.populate("city");

    if (
      validated.image !== undefined &&
      oldImageKey &&
      oldImageKey !== doc.image?.publickey
    ) {
      await safeDeleteS3File(oldImageKey);
    }

    logger.info("Institute updated", { operation, id: targetId });
    return apiSuccess(
      { institute: formatSafeInstitute(doc) },
      "Institute updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteInstitute(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Institute");

    await connectToDatabase();
    const inUse = await Hostel.exists({ "institute.institute": targetId });
    if (inUse) {
      throw new AppError(
        "Cannot delete institute because it is linked to one or more hostels.",
        409
      );
    }

    const doc = await Institute.findByIdAndDelete(targetId);
    if (!doc) throw new AppError("Institute not found.", 404);

    if (doc.image?.publickey) {
      await safeDeleteS3File(doc.image.publickey);
    }

    logger.info("Institute deleted", { operation, id: targetId });
    return apiSuccess({ id: targetId }, "Institute deleted successfully.");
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
      Math.max(1, parseInt(searchParams.get("limit") || "50", 10) || 50)
    );

    await connectToDatabase();

    const filter: Record<string, unknown> = { isActive: true };
    if (cityId) filter.city = cityId;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: regex }, { slug: regex }];
    }

    const docs = await Institute.find(filter)
      .populate("city")
      .collation({ locale: "en", strength: 2 })
      .sort({ name: 1 })
      .limit(limit)
      .exec();

    const instituteIds = docs.map((doc) => doc._id);
    const countByInstituteId = new Map<string, number>();

    if (instituteIds.length > 0) {
      const hostelCounts = await Hostel.aggregate<{
        _id: mongoose.Types.ObjectId;
        count: number;
      }>([
        {
          $match: {
            isActive: true,
            "institute.institute": { $in: instituteIds },
          },
        },
        { $unwind: "$institute" },
        {
          $match: {
            "institute.institute": { $in: instituteIds },
          },
        },
        {
          $group: {
            _id: {
              institute: "$institute.institute",
              hostel: "$_id",
            },
          },
        },
        {
          $group: {
            _id: "$_id.institute",
            count: { $sum: 1 },
          },
        },
      ]);

      for (const row of hostelCounts) {
        countByInstituteId.set(row._id.toString(), row.count);
      }
    }

    const items: PublicInstitute[] = docs.map((doc) => {
      const rawCity = doc.city as unknown;
      const formattedCity =
        rawCity && typeof rawCity === "object" && "_id" in rawCity
          ? formatSafeCity(rawCity as ICityDocument)
          : String(rawCity ?? "");

      return {
        id: doc._id.toString(),
        name: doc.name,
        slug: doc.slug,
        image:
          doc.image && doc.image.publickey
            ? {
                url: doc.image.url || getMediaUrl(doc.image.publickey) || "",
                publickey: doc.image.publickey,
              }
            : undefined,
        city: formattedCity,
        hostelCount: countByInstituteId.get(doc._id.toString()) ?? 0,
      };
    });

    return apiSuccess({ items }, "Public institutes retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}
