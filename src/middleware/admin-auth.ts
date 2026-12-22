import { NextRequest } from "next/server";
import { getAdminTokenFromRequest } from "@/lib/cookies";
import { verifyAdminToken } from "@/lib/jwt";
import connectToDatabase from "@/lib/mongodb";
import { Admin, IAdminDocument } from "@/models/admin.model";
import { SafeAdmin, JwtAdminPayload } from "@/types/admin.types";
import { AppError } from "@/lib/api-response";
import { createLogger } from "@/lib/logger";

const logger = createLogger("AdminAuth");

export interface AuthenticatedAdminContext {
  admin: SafeAdmin;
  token: JwtAdminPayload;
}

export function formatSafeAdmin(doc: IAdminDocument): SafeAdmin {
  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    status: doc.status,
    lastLoginAt: doc.lastLoginAt ? doc.lastLoginAt.toISOString() : null,
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date().toISOString(),
  };
}

export async function authenticateAdmin(
  request: NextRequest
): Promise<AuthenticatedAdminContext> {
  const token = getAdminTokenFromRequest(request);

  if (!token) {
    logger.debug("Auth failed: missing session cookie", { operation: "authenticateAdmin" });
    throw new AppError("Authentication required. No session cookie found.", 401);
  }

  const decoded = verifyAdminToken(token);

  if (!decoded) {
    logger.warn("Auth failed: invalid or expired token", { operation: "authenticateAdmin" });
    throw new AppError("Invalid or expired authentication token.", 401);
  }

  await connectToDatabase();

  const adminDoc = await Admin.findById(decoded.id);

  if (!adminDoc) {
    logger.warn("Auth failed: admin account not found", { operation: "authenticateAdmin", adminId: decoded.id });
    throw new AppError("Admin account no longer exists.", 401);
  }

  if (adminDoc.status !== "active") {
    logger.warn("Auth failed: admin account inactive", { operation: "authenticateAdmin", adminId: decoded.id });
    throw new AppError("Admin account is inactive. Please contact your system administrator.", 401);
  }

  return {
    admin: formatSafeAdmin(adminDoc),
    token: decoded,
  };
}
