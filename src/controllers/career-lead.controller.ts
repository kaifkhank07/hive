import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { CareerLead, type ICareerLeadDocument } from "@/models/career-lead.model";
import {
  CareerVacancy,
  type ICareerVacancyDocument,
} from "@/models/career-vacancy.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { apiSuccess, AppError } from "@/lib/api-response";
import { createErrorHandler, escapeRegex, resolveIdParam } from "@/lib/controller-utils";
import {
  createCareerLeadSchema,
  updateCareerLeadSchema,
  careerLeadQuerySchema,
  objectIdSchema,
} from "@/validations/career-lead.validation";
import type {
  SafeCareerLead,
  PaginatedCareerLeadsResult,
} from "@/types/career-lead.types";
import { formatSafeCareerVacancy } from "@/controllers/career-vacancy.controller";
import { deleteFileFromS3, parseRequestBody, uploadS3File } from "@/lib/s3";
import { getMediaUrl } from "@/lib/media";
import { createLogger } from "@/lib/logger";

const logger = createLogger("CareerLeadController");
const handleError = createErrorHandler(
  "CareerLeadController",
  "Duplicate career application record."
);

function formatSafeCareerLead(doc: ICareerLeadDocument): SafeCareerLead {
  const rawVacancy = doc.vacancy as unknown;
  const formattedVacancy =
    rawVacancy && typeof rawVacancy === "object" && "_id" in rawVacancy
      ? formatSafeCareerVacancy(rawVacancy as ICareerVacancyDocument)
      : String(rawVacancy ?? "");

  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    vacancy: formattedVacancy,
    resume: {
      url: doc.resume?.url || getMediaUrl(doc.resume?.publickey) || "",
      publickey: doc.resume?.publickey || "",
    },
    status: doc.status || "new",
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
    const { page, limit, status, vacancy, search, sortBy, sortOrderDir } =
      careerLeadQuerySchema.parse(rawQuery);

    await connectToDatabase();

    const filter: Record<string, unknown> = {};
    if (status && status !== "all") {
      filter.status = status;
    }
    if (vacancy) {
      filter.vacancy = vacancy;
    }
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const sortOptions: Record<string, 1 | -1> = {};
    const sortField = sortBy || "createdAt";
    sortOptions[sortField] = sortOrderDir === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    const [total, docs] = await Promise.all([
      CareerLead.countDocuments(filter),
      CareerLead.find(filter)
        .populate({ path: "vacancy", populate: { path: "locations" } })
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    const result: PaginatedCareerLeadsResult = {
      items: docs.map(formatSafeCareerLead),
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return apiSuccess(result, "Career applications retrieved successfully.");
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function createPublic(request: NextRequest): Promise<NextResponse> {
  const operation = "createPublic";
  let uploadedKey: string | undefined;

  try {
    const body = await parseRequestBody(request);
    if (!body || Object.keys(body).length === 0) {
      throw new AppError("Request body is required.", 400);
    }

    const vacancyIdParsed = objectIdSchema.safeParse(body.vacancy);
    if (!vacancyIdParsed.success) {
      throw new AppError("Please select a valid vacancy.", 400);
    }

    await connectToDatabase();

    const vacancyDoc = await CareerVacancy.findById(vacancyIdParsed.data);
    if (!vacancyDoc || !vacancyDoc.isActive) {
      throw new AppError(
        "The selected vacancy is no longer active or does not exist.",
        400
      );
    }

    const resumeInput = body.resume;
    if (!resumeInput) {
      throw new AppError("Please upload your resume (PDF).", 400);
    }

    if (
      typeof resumeInput === "object" &&
      resumeInput !== null &&
      "type" in resumeInput &&
      typeof (resumeInput as { type?: unknown }).type === "string"
    ) {
      const mime = (resumeInput as { type: string }).type.toLowerCase();
      if (mime !== "application/pdf") {
        throw new AppError("Only PDF resume files are allowed.", 400);
      }
    }

    const uploadedResume = await uploadS3File(resumeInput, "career-resumes");
    if (!uploadedResume) {
      throw new AppError("Please upload a valid PDF resume.", 400);
    }
    uploadedKey = uploadedResume.publickey;

    const validated = createCareerLeadSchema.parse({
      name: body.name,
      email: body.email,
      vacancy: vacancyIdParsed.data,
      resume: uploadedResume,
      status: "new",
    });

    const created = await CareerLead.create({
      name: validated.name.trim(),
      email: validated.email.trim().toLowerCase(),
      vacancy: validated.vacancy,
      resume: validated.resume,
      status: "new",
    });

    await created.populate({ path: "vacancy", populate: { path: "locations" } });

    logger.info("Career application submitted", {
      operation,
      id: created._id.toString(),
      vacancy: validated.vacancy,
    });

    return apiSuccess(
      { careerLead: formatSafeCareerLead(created) },
      "Application submitted successfully.",
      201
    );
  } catch (error) {
    if (uploadedKey) {
      await deleteFileFromS3(uploadedKey).catch(() => { });
    }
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
    const targetId = await resolveIdParam(context.params, "Career Lead");

    await connectToDatabase();
    const doc = await CareerLead.findById(targetId).populate({
      path: "vacancy",
      populate: { path: "locations" },
    });
    if (!doc) throw new AppError("Career application not found.", 404);

    return apiSuccess(
      { careerLead: formatSafeCareerLead(doc) },
      "Career application retrieved successfully."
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
    const targetId = await resolveIdParam(context.params, "Career Lead");

    const body = await request.json().catch(() => null);
    if (!body) throw new AppError("Request body is required.", 400);

    const validated = updateCareerLeadSchema.parse(body);

    await connectToDatabase();
    const doc = await CareerLead.findById(targetId);
    if (!doc) throw new AppError("Career application not found.", 404);

    doc.status = validated.status;
    await doc.save();
    await doc.populate({ path: "vacancy", populate: { path: "locations" } });

    logger.info("Career application updated", { operation, id: targetId });
    return apiSuccess(
      { careerLead: formatSafeCareerLead(doc) },
      "Career application updated successfully."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}

export async function deleteCareerLead(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
): Promise<NextResponse> {
  const operation = "delete";
  try {
    await authenticateAdmin(request);
    const targetId = await resolveIdParam(context.params, "Career Lead");

    await connectToDatabase();
    const deleted = await CareerLead.findByIdAndDelete(targetId);
    if (!deleted) throw new AppError("Career application not found.", 404);

    if (deleted.resume?.publickey) {
      await deleteFileFromS3(deleted.resume.publickey).catch(() => { });
    }

    logger.info("Career application deleted", { operation, id: targetId });
    return apiSuccess(
      { id: targetId },
      "Career application deleted permanently."
    );
  } catch (error) {
    return handleError(error, operation);
  }
}
