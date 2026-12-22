import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { apiError, AppError, formatZodErrors } from "@/lib/api-response";
import { createLogger } from "@/lib/logger";
import { objectIdSchema } from "@/validations/common.validation";

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function resolveIdParam(
  paramsPromise: Promise<{ id: string }> | { id: string },
  entityLabel = "Record"
): Promise<string> {
  const resolved = await paramsPromise;
  const validated = objectIdSchema.safeParse(resolved.id);
  if (!validated.success) {
    throw new AppError(`Invalid ${entityLabel} ID format.`, 400);
  }
  return validated.data;
}

export function createErrorHandler(moduleName: string, duplicateMessage: string) {
  const logger = createLogger(moduleName);

  return function handleError(error: unknown, operation = "general"): NextResponse {
    if (error instanceof AppError) {
      if (error.statusCode >= 500) {
        logger.error(error.message, error, { operation, statusCode: error.statusCode });
      } else {
        logger.warn(error.message, {
          operation,
          statusCode: error.statusCode,
          errors: error.errors,
        });
      }
      return apiError(error.message, error.statusCode, error.errors);
    }

    if (error instanceof ZodError) {
      const formattedErrors = formatZodErrors(error);
      logger.warn("Validation failed", {
        operation,
        statusCode: 400,
        errors: formattedErrors,
      });
      return apiError("Validation failed", 400, formattedErrors);
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: number }).code === 11000
    ) {
      logger.warn(duplicateMessage, { operation, statusCode: 409 });
      return apiError(duplicateMessage, 409);
    }

    logger.error("Unhandled server error", error, { operation, statusCode: 500 });
    return apiError("Internal server error", 500);
  };
}
