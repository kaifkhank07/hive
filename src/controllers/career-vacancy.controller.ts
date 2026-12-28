import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import {
  CareerVacancy,
  type ICareerVacancyDocument,
} from "@/models/career-vacancy.model";
import { CareerLead } from "@/models/career-lead.model";
import { City, type ICityDocument } from "@/models/city.model";
import { formatSafeCity } from "@/controllers/city.controller";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { generateUniqueSlug } from "@/lib/slug";
import { apiSuccess, AppError } from "@/lib/api-response";
import {
  createCareerVacancySchema,
  updateCareerVacancySchema,
  careerVacancyQuerySchema,
} from "@/validations/career-vacancy.validation";
import type {
  SafeCareerVacancy,
  PublicCareerVacancy,
  PublicCareerVacancyLocation,
  PaginatedCareerVacanciesResult,
} from "@/types/career-vacancy.types";
import { createLogger } from "@/lib/logger";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";

const logger = createLogger("CareerVacancyController");
const handleError = createErrorHandler(
  "CareerVacancyController",
  "A career vacancy with this title already exists."
);

function formatLocations(rawLocations: unknown): SafeCareerVacancy["locations"] {
  if (!Array.isArray(rawLocations)) return [];
  return rawLocations.map((loc) =>
    loc && typeof loc === "object" && "_id" in loc
      ? formatSafeCity(loc as ICityDocument)
      : String(loc ?? "")
  );
}

function formatPublicLocations(
  rawLocations: unknown
): PublicCareerVacancyLocation[] {
  if (!Array.isArray(rawLocations)) return [];
  return rawLocations
    .filter(
      (loc): loc is ICityDocument =>
        Boolean(loc && typeof loc === "object" && "_id" in loc && "city" in loc)
    )
    .map((loc) => ({
      id: loc._id.toString(),
      city: loc.city,
      slug: loc.slug,
    }));
}

export function formatSafeCareerVacancy(
  doc: ICareerVacancyDocument
): SafeCareerVacancy {
  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    locations: formatLocations(doc.locations),
    summary: doc.summary,
    sortOrder: doc.sortOrder ?? 0,
    isActive: doc.isActive ?? true,
    createdAt: doc.createdAt
      ? doc.createdAt.toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? doc.updatedAt.toISOString()
      : new Date().toISOString(),
  };
}

function formatPublicCareerVacancy(
  doc: ICareerVacancyDocument
): PublicCareerVacancy {
  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    locations: formatPublicLocations(doc.locations),
    summary: doc.summary,
    sortOrder: doc.sortOrder ?? 0,
  };
}

async function ensureCitiesExist(cityIds: string[]): Promise<void> {
  const count = await City.countDocuments({ _id: { $in: cityIds } });
  if (count !== cityIds.length) {
    throw new AppError("One or more selected cities do not exist.", 404);
  }
}

export async function list(request: NextRequest): Promise<NextResponse> {
  const operation = "list";
  try {
    await authenticateAdmin(request);

    const rawQuery = Object.fromEntries(request.nextUrl.searchParams);
    const { page, limit, search, isActive, sortBy, sortOrderDir } =
      careerVacancyQuerySchema.parse(rawQuery);

    await connectToDatabase();

    const filter: Record<string, unknown> = {};
    if (isActive !== undefined) {
      filter.isActive = isActive;
    }
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: regex }, { summary: regex }, { slug: regex }];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    const sortField = sortBy || "sortOrder";
    sortOptions[sortField] = sortOrderDir === "desc" ? -1 : 1;
    if (sortField !== "createdAt") {
      sortOptions.createdAt = 1;
    }

    const skip = (page - 1) * limit;

    const [total, docs] = await Promise.all([
      CareerVacancy.countDocuments(filter),
      CareerVacancy.find(filter)
        .populate("locations")
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    const result: PaginatedCareerVacanciesResult = {
      items: docs.map(formatSafeCareerVacancy),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Career vacancies retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function listPublic(): Promise<NextResponse> {
  const operation = "listPublic";
  try {
    await connectToDatabase();

    const docs = await CareerVacancy.find({ isActive: true })
      .populate("locations")
      .sort({ sortOrder: 1, createdAt: 1 })
      .exec();

    return apiSuccess(
      { items: docs.map(formatPublicCareerVacancy) },
      "Active career vacancies retrieved successfully."
    );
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

    const validated = createCareerVacancySchema.parse(body);

    await connectToDatabase();
    await ensureCitiesExist(validated.locations);

    const slug = await generateUniqueSlug(CareerVacancy, validated.title.trim());

    const created = await CareerVacancy.create({
      title: validated.title.trim(),
      slug,
      locations: validated.locations,
      summary: validated.summary.trim(),
      sortOrder: validated.sortOrder ?? 0,
      isActive: validated.isActive ?? true,
    });

    await created.populate("locations");

    logger.info("Career vacancy created", {
      operation,
      id: created._id.toString(),
    });

    return apiSuccess(
      { vacancy: formatSafeCareerVacancy(created) },
      "Career vacancy created successfully.",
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
    const targetId = await resolveIdParam(context.params, "Career Vacancy");

    await connectToDatabase();
    const doc = await CareerVacancy.findById(targetId).populate("locations");
    if (!doc) throw new AppError("Career vacancy not found.", 404);

    return apiSuccess(
      { vacancy: formatSafeCareerVacancy(doc) },
      "Career vacancy retrieved successfully."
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
    const targetId = await resolveIdParam(context.params, "Career Vacancy");

    const body = await request.json().catch(() => null);
    if (!body) throw new AppError("Request body is required.", 400);

    const validated = updateCareerVacancySchema.parse(body);

    await connectToDatabase();
    const doc = await CareerVacancy.findById(targetId);
    if (!doc) throw new AppError("Career vacancy not found.", 404);

    if (validated.locations !== undefined) {
      await ensureCitiesExist(validated.locations);
      doc.locations = validated.locations as unknown as typeof doc.locations;
    }

    if (validated.title !== undefined) {
      const nextTitle = validated.title.trim();
      if (nextTitle.toLowerCase() !== doc.title.toLowerCase()) {
        doc.slug = await generateUniqueSlug(CareerVacancy, nextTitle, targetId);
      }
      doc.title = nextTitle;
    }

    if (validated.summary !== undefined) {
      doc.summary = validated.summary.trim();
    }

    if (validated.sortOrder !== undefined) {
      doc.sortOrder = validated.sortOrder;
    }

    if (validated.isActive !== undefined) {
      doc.isActive = validated.isActive;
    }

    await doc.save();
    await doc.populate("locations");

    logger.info("Career vacancy updated", { operation, id: targetId });
    return apiSuccess(
      { vacancy: formatSafeCareerVacancy(doc) },
      "Career vacancy updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteCareerVacancy(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Career Vacancy");

    await connectToDatabase();
    const inUse = await CareerLead.exists({ vacancy: targetId });
    if (inUse) {
      throw new AppError(
        "Cannot delete this vacancy because career applications reference it.",
        409
      );
    }

    const deleted = await CareerVacancy.findByIdAndDelete(targetId);
    if (!deleted) throw new AppError("Career vacancy not found.", 404);

    logger.info("Career vacancy deleted", { operation, id: targetId });
    return apiSuccess(
      { id: targetId },
      "Career vacancy deleted permanently."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}
