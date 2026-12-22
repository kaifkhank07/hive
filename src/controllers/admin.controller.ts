import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ZodError } from "zod";
import connectToDatabase from "@/lib/mongodb";
import { Admin, formatSafeAdmin } from "@/models/admin.model";
import { authenticateAdmin } from "@/middleware/admin-auth";
import { signAdminToken } from "@/lib/jwt";
import { setAdminAuthCookie, clearAdminAuthCookie } from "@/lib/cookies";
import {
  apiSuccess,
  apiError,
  formatZodErrors,
  AppError,
} from "@/lib/api-response";
import { loginSchema } from "@/validations/admin.validation";
import { createLogger } from "@/lib/logger";

const logger = createLogger("AdminController");

function handleError(error: unknown, operation: string): NextResponse {
  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      logger.error(error.message, error, { operation, statusCode: error.statusCode });
    } else {
      logger.warn(error.message, { operation, statusCode: error.statusCode });
    }
    return apiError(error.message, error.statusCode, error.errors);
  }

  if (error instanceof ZodError) {
    const errors = formatZodErrors(error);
    logger.warn("Validation failed", { operation, statusCode: 400, errors });
    return apiError("Validation failed", 400, errors);
  }

  logger.error("Unhandled server error", error, { operation, statusCode: 500 });
  return apiError("Internal server error", 500);
}

/**
 * POST /api/admin/auth/login
 */
export async function login(request: NextRequest): Promise<NextResponse> {
  const operation = "login";
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      throw new AppError("Request body is required.", 400);
    }

    const validated = loginSchema.parse(body);

    await connectToDatabase();

    const email = validated.email.toLowerCase().trim();
    const adminDoc = await Admin.findOne({ email }).select("+password");

    if (!adminDoc || !adminDoc.password) {
      logger.warn("Login failed: admin not found", { operation, email });
      throw new AppError("Invalid email or password.", 401);
    }

    if (adminDoc.status !== "active") {
      logger.warn("Login rejected: inactive account", { operation, email });
      throw new AppError("Account is inactive. Please contact your administrator.", 401);
    }

    const isMatch = await bcrypt.compare(validated.password, adminDoc.password);
    if (!isMatch) {
      logger.warn("Login failed: password mismatch", { operation, email });
      throw new AppError("Invalid email or password.", 401);
    }

    adminDoc.lastLoginAt = new Date();
    await adminDoc.save();

    const admin = formatSafeAdmin(adminDoc);
    const token = signAdminToken({ id: admin.id, email: admin.email });

    const response = apiSuccess({ admin }, "Login successful.", 200);
    setAdminAuthCookie(response, token);

    logger.info("Admin logged in", { operation, adminId: admin.id, email: admin.email });
    return response;
  } catch (error) {
    return handleError(error, operation);
  }
}

/**
 * POST /api/admin/auth/logout
 */
export async function logout(): Promise<NextResponse> {
  const operation = "logout";
  try {
    const response = apiSuccess(null, "Logged out successfully.", 200);
    clearAdminAuthCookie(response);
    logger.info("Admin logged out", { operation });
    return response;
  } catch (error) {
    return handleError(error, operation);
  }
}

/**
 * GET /api/admin/auth/me
 */
export async function getMe(request: NextRequest): Promise<NextResponse> {
  const operation = "getMe";
  try {
    const { admin } = await authenticateAdmin(request);
    logger.debug("Admin session verified", { operation, adminId: admin.id });
    return apiSuccess({ admin }, "Admin session verified.", 200);
  } catch (error) {
    return handleError(error, operation);
  }
}
