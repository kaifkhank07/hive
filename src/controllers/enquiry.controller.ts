import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Enquiry, type IEnquiryDocument } from "@/models/enquiry.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { apiSuccess, AppError } from "@/lib/api-response";
import { createErrorHandler } from "@/lib/controller-utils";
import {
  createEnquirySchema,
  updateEnquirySchema,
  enquiryQuerySchema,
  objectIdSchema,
} from "@/validations/enquiry.validation";
import type {
  SafeEnquiry,
  PaginatedEnquiriesResult,
} from "@/types/enquiry.types";
import { createLogger } from "@/lib/logger";
import { sendEnquiryToTeleCRM } from "@/services/telecrm.service";

const logger = createLogger("EnquiryController");
const handleError = createErrorHandler(
  "EnquiryController",
  "Duplicate enquiry record."
);

function formatSafeEnquiry(doc: IEnquiryDocument): SafeEnquiry {
  return {
    id: doc._id.toString(),
    name: doc.name,
    number: doc.number,
    email: doc.email ?? null,
    hostelCity: doc.hostelCity,
    gender: doc.gender,
    message: doc.message ?? null,
    status: doc.status || "new",
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date().toISOString(),
  };
}

async function resolveIdParam(
  paramsPromise: Promise<{ id: string }> | { id: string }
): Promise<string> {
  const resolved = await paramsPromise;
  const validated = objectIdSchema.safeParse(resolved.id);
  if (!validated.success) {
    throw new AppError("Invalid Enquiry ID format.", 400);
  }
  return validated.data;
}

export async function list(request: NextRequest): Promise<NextResponse> {
  const operation = "list";
  try {
    await authenticateAdmin(request);

    const { searchParams } = new URL(request.url);
    const rawQuery: Record<string, string> = {};
    searchParams.forEach((val, key) => {
      rawQuery[key] = val;
    });

    const validatedQuery = enquiryQuerySchema.parse(rawQuery);
    const { page, limit, status, gender, search, hostelCity, sortBy, sortOrderDir } = validatedQuery;

    await connectToDatabase();

    const filter: Record<string, unknown> = {};

    if (status && status !== "all") {
      filter.status = status;
    }

    if (gender && gender !== "all") {
      filter.gender = gender;
    }

    if (hostelCity) {
      filter.hostelCity = { $regex: new RegExp(`^${hostelCity}$`, "i") };
    }

    if (search) {
      const searchRegex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { name: searchRegex },
        { number: searchRegex },
        { email: searchRegex },
        { hostelCity: searchRegex },
        { message: searchRegex },
      ];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    const sortField = sortBy || "createdAt";
    sortOptions[sortField] = sortOrderDir === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    const [total, enquiryDocs] = await Promise.all([
      Enquiry.countDocuments(filter),
      Enquiry.find(filter).sort(sortOptions).skip(skip).limit(limit).exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    const result: PaginatedEnquiriesResult = {
      items: enquiryDocs.map(formatSafeEnquiry),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Enquiries retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

async function createEnquiryDoc(body: unknown): Promise<SafeEnquiry> {
  const validated = createEnquirySchema.parse(body);

  await connectToDatabase();

  const newDoc = new Enquiry({
    name: validated.name.trim(),
    number: validated.number.trim(),
    email: validated.email ? validated.email.trim().toLowerCase() : null,
    hostelCity: validated.hostelCity.trim(),
    gender: validated.gender,
    message: validated.message ? validated.message.trim() : null,
    status: validated.status || "new",
  });

  await newDoc.save();
  return formatSafeEnquiry(newDoc);
}

export async function create(request: NextRequest): Promise<NextResponse> {
  const operation = "create";
  try {
    await authenticateAdmin(request);

    const body = await request.json().catch(() => null);
    if (!body) {
      throw new AppError("Request body is required.", 400);
    }

    const enquiry = await createEnquiryDoc(body);
    return apiSuccess({ enquiry }, "Enquiry created successfully.", 201);
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function createPublic(request: NextRequest): Promise<NextResponse> {
  const operation = "createPublic";
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      throw new AppError("Request body is required.", 400);
    }

    const publicPayload = {
      ...(typeof body === "object" && body !== null ? body : {}),
      status: "new",
    };

    const enquiry = await createEnquiryDoc(publicPayload);

    void sendEnquiryToTeleCRM({
      name: enquiry.name,
      number: enquiry.number,
      email: enquiry.email,
      hostelCity: enquiry.hostelCity,
      gender: enquiry.gender,
      message: enquiry.message,
      status: enquiry.status,
      source: "Website Enquiry",
    }).catch((err) => {
      logger.warn("Non-blocking TeleCRM enquiry sync failed", {
        operation,
        error: err instanceof Error ? err.message : String(err),
      });
    });

    return apiSuccess({ enquiry }, "Your enquiry has been submitted successfully.", 201);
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
    const targetId = await resolveIdParam(context.params);

    await connectToDatabase();
    const doc = await Enquiry.findById(targetId);
    if (!doc) {
      throw new AppError("Enquiry not found.", 404);
    }

    return apiSuccess(
      { enquiry: formatSafeEnquiry(doc) },
      "Enquiry retrieved successfully."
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
    const targetId = await resolveIdParam(context.params);

    const body = await request.json().catch(() => null);
    if (!body) {
      throw new AppError("Request body is required.", 400);
    }

    const validated = updateEnquirySchema.parse(body);

    await connectToDatabase();
    const doc = await Enquiry.findById(targetId);
    if (!doc) {
      throw new AppError("Enquiry not found.", 404);
    }

    if (validated.name !== undefined) doc.name = validated.name.trim();
    if (validated.number !== undefined) doc.number = validated.number.trim();
    if (validated.email !== undefined) {
      doc.email = validated.email ? validated.email.trim().toLowerCase() : null;
    }
    if (validated.hostelCity !== undefined) doc.hostelCity = validated.hostelCity.trim();
    if (validated.gender !== undefined) doc.gender = validated.gender;
    if (validated.message !== undefined) {
      doc.message = validated.message ? validated.message.trim() : null;
    }
    if (validated.status !== undefined) doc.status = validated.status;

    await doc.save();

    return apiSuccess(
      { enquiry: formatSafeEnquiry(doc) },
      "Enquiry updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteEnquiry(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params);

    await connectToDatabase();
    const doc = await Enquiry.findById(targetId);
    if (!doc) {
      throw new AppError("Enquiry not found.", 404);
    }

    await Enquiry.findByIdAndDelete(targetId);

    return apiSuccess(
      { message: "Enquiry deleted successfully.", id: targetId },
      "Enquiry deleted successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}
