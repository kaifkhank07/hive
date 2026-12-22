import jwt, { type SignOptions } from "jsonwebtoken";
import type { JwtAdminPayload } from "@/types/admin.types";
import { createLogger } from "@/lib/logger";

const logger = createLogger("JWT");

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("JWT_SECRET must be set in production environment.");
    }
    logger.warn("JWT_SECRET is not defined; using development fallback.", {
      operation: "getJwtSecret",
    });
    return "dev_fallback_hive_jwt_secret_key_change_in_production";
  }
  return secret;
}

export function signAdminToken(admin: { id: string; email: string }): string {
  const secret = getJwtSecret();
  const expiresIn = (process.env.JWT_EXPIRES_IN || "1d") as SignOptions["expiresIn"];

  const payload: Omit<JwtAdminPayload, "iat" | "exp"> = {
    id: admin.id,
    email: admin.email,
    type: "access",
  };

  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyAdminToken(token: string): JwtAdminPayload | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as jwt.JwtPayload;
    if (
      !decoded ||
      typeof decoded !== "object" ||
      typeof decoded.id !== "string" ||
      typeof decoded.email !== "string" ||
      decoded.type !== "access"
    ) {
      return null;
    }

    return {
      id: decoded.id,
      email: decoded.email,
      type: "access",
      iat: decoded.iat,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}
