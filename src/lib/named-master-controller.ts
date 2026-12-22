import { NextRequest, NextResponse } from "next/server";
import type mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { apiSuccess, AppError } from "@/lib/api-response";
import { createLogger } from "@/lib/logger";
import { safeDeleteS3File, uploadS3File, parseRequestBody } from "@/lib/s3";
import { getMediaUrl } from "@/lib/media";
import {
  createErrorHandler,
  escapeRegex,
  resolveIdParam,
} from "@/lib/controller-utils";
import type { IFileOption, PaginationMeta } from "@/types/general.types";

interface NamedDoc extends mongoose.Document {
  name: string;
  image?: IFileOption;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SafeNamedItem {
  id: string;
  name: string;
  image?: IFileOption;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NamedQueryInput {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
  sortBy?: "name" | "createdAt";
  sortOrderDir?: "asc" | "desc";
}

interface SchemaParser<T> {
  parse(data: unknown): T;
}

export function createNamedMasterController<TDoc extends NamedDoc>(config: {
  moduleName: string;
  entityLabel: string;
  responseKey: string;
  model: mongoose.Model<TDoc>;
  s3Folder?: string;
  withImage?: boolean;
  createSchema: SchemaParser<{ name: string; image?: IFileOption; isActive?: boolean }>;
  updateSchema: SchemaParser<{
    name?: string;
    image?: IFileOption | null;
    isActive?: boolean;
  }>;
  querySchema: SchemaParser<NamedQueryInput>;
  checkInUse?: (id: string) => Promise<boolean>;
}) {
  const {
    moduleName,
    entityLabel,
    responseKey,
    model,
    s3Folder,
    withImage = true,
    createSchema,
    updateSchema,
    querySchema,
    checkInUse,
  } = config;

  const logger = createLogger(moduleName);
  const handleError = createErrorHandler(
    moduleName,
    `A ${entityLabel.toLowerCase()} with this name already exists.`
  );

  function formatDoc(doc: TDoc): SafeNamedItem {
    return {
      id: doc._id.toString(),
      name: doc.name,
      ...(withImage
        ? {
            image:
              doc.image && doc.image.publickey
                ? {
                    url: doc.image.url || getMediaUrl(doc.image.publickey) || "",
                    publickey: doc.image.publickey,
                  }
                : undefined,
          }
        : {}),
      isActive: doc.isActive ?? true,
      createdAt: doc.createdAt
        ? doc.createdAt.toISOString()
        : new Date().toISOString(),
      updatedAt: doc.updatedAt
        ? doc.updatedAt.toISOString()
        : new Date().toISOString(),
    };
  }

  async function list(request: NextRequest): Promise<NextResponse> {
    const operation = "list";
    try {
      await authenticateAdmin(request);

      const rawQuery = Object.fromEntries(request.nextUrl.searchParams);
      const { page, limit, search, isActive, sortBy, sortOrderDir } =
        querySchema.parse(rawQuery);

      await connectToDatabase();

      const filter: Record<string, unknown> = {};
      if (isActive !== undefined) {
        filter.isActive = isActive;
      }
      if (search) {
        filter.name = { $regex: new RegExp(escapeRegex(search), "i") };
      }

      const sortOptions: Record<string, 1 | -1> = {};
      sortOptions[sortBy || "name"] = sortOrderDir === "desc" ? -1 : 1;

      const skip = (page - 1) * limit;

      const [total, docs] = await Promise.all([
        model.countDocuments(filter),
        model
          .find(filter)
          .collation({ locale: "en", strength: 2 })
          .sort(sortOptions)
          .skip(skip)
          .limit(limit)
          .exec(),
      ]);

      const totalPages = Math.ceil(total / limit) || 1;
      const pagination: PaginationMeta = {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      };

      return apiSuccess(
        { items: docs.map(formatDoc), pagination },
        `${entityLabel} list retrieved successfully.`
      );
    } catch (error) {
      return handleError(error, operation);
    }
  }

  async function create(request: NextRequest): Promise<NextResponse> {
    const operation = "create";
    try {
      await authenticateAdmin(request);

      const body = await parseRequestBody(request);
      if (!body || Object.keys(body).length === 0) {
        throw new AppError("Request body is required.", 400);
      }

      if (withImage && body.image && s3Folder) {
        body.image = await uploadS3File(body.image, s3Folder);
      }

      const validated = createSchema.parse(body);

      await connectToDatabase();

      const doc = new model({
        name: validated.name.trim(),
        ...(withImage ? { image: validated.image } : {}),
        isActive: validated.isActive ?? true,
      });
      await doc.save();

      logger.info(`${entityLabel} created`, {
        operation,
        id: doc._id.toString(),
      });
      return apiSuccess(
        { [responseKey]: formatDoc(doc) },
        `${entityLabel} created successfully.`,
        201
      );
    } catch (error) {
      return handleError(error, operation);
    }
  }

  async function getById(
    request: NextRequest,
    context: { params: Promise<{ id: string }> | { id: string } }
  ): Promise<NextResponse> {
    const operation = "getById";
    try {
      await authenticateAdmin(request);
      const targetId = await resolveIdParam(context.params, entityLabel);

      await connectToDatabase();
      const doc = await model.findById(targetId);
      if (!doc) {
        throw new AppError(`${entityLabel} not found.`, 404);
      }

      return apiSuccess(
        { [responseKey]: formatDoc(doc) },
        `${entityLabel} retrieved successfully.`
      );
    } catch (error) {
      return handleError(error, operation);
    }
  }

  async function update(
    request: NextRequest,
    context: { params: Promise<{ id: string }> | { id: string } }
  ): Promise<NextResponse> {
    const operation = "update";
    try {
      await authenticateAdmin(request);
      const targetId = await resolveIdParam(context.params, entityLabel);

      const body = await parseRequestBody(request);
      if (!body || Object.keys(body).length === 0) {
        throw new AppError("Request body is required.", 400);
      }

      if (withImage && body.image !== undefined && body.image !== null && s3Folder) {
        body.image = await uploadS3File(body.image, s3Folder);
      }

      const validated = updateSchema.parse(body);

      await connectToDatabase();
      const doc = await model.findById(targetId);
      if (!doc) {
        throw new AppError(`${entityLabel} not found.`, 404);
      }

      const oldImageKey = doc.image?.publickey;

      if (validated.name !== undefined) {
        doc.name = validated.name.trim();
      }
      if (withImage && validated.image !== undefined) {
        doc.image = validated.image ?? undefined;
      }
      if (validated.isActive !== undefined) {
        doc.isActive = validated.isActive;
      }

      await doc.save();

      if (
        withImage &&
        validated.image !== undefined &&
        oldImageKey &&
        oldImageKey !== doc.image?.publickey
      ) {
        safeDeleteS3File(oldImageKey, targetId).catch((err) => {
          logger.warn(`Failed to delete old ${entityLabel} image from S3`, {
            operation,
            error: String(err),
          });
        });
      }

      logger.info(`${entityLabel} updated`, { operation, id: targetId });
      return apiSuccess(
        { [responseKey]: formatDoc(doc) },
        `${entityLabel} updated successfully.`
      );
    } catch (error) {
      return handleError(error, operation);
    }
  }

  async function remove(
    request: NextRequest,
    context: { params: Promise<{ id: string }> | { id: string } }
  ): Promise<NextResponse> {
    const operation = "delete";
    try {
      await authenticateAdmin(request);
      const targetId = await resolveIdParam(context.params, entityLabel);

      await connectToDatabase();
      const doc = await model.findById(targetId);
      if (!doc) {
        throw new AppError(`${entityLabel} not found.`, 404);
      }

      if (checkInUse && (await checkInUse(targetId))) {
        throw new AppError(
          `Cannot delete ${entityLabel.toLowerCase()} because it is currently linked to one or more hostels.`,
          409
        );
      }

      const imageKey = doc.image?.publickey;
      await model.findByIdAndDelete(targetId);

      if (withImage && imageKey) {
        safeDeleteS3File(imageKey, targetId).catch((err) => {
          logger.warn(`Failed to delete ${entityLabel} image from S3`, {
            operation,
            error: String(err),
          });
        });
      }

      logger.info(`${entityLabel} deleted`, { operation, id: targetId });
      return apiSuccess(
        { id: targetId },
        `${entityLabel} deleted successfully.`
      );
    } catch (error) {
      return handleError(error, operation);
    }
  }

  return { list, create, getById, update, remove, formatDoc };
}
