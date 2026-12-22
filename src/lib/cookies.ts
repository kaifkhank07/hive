import { NextRequest, NextResponse } from "next/server";

export function getAdminCookieName(): string {
  return process.env.ADMIN_COOKIE_NAME || "hive_admin_token";
}

export function getAdminCookieMaxAge(): number {
  const envMaxAge = process.env.ADMIN_COOKIE_MAX_AGE;
  if (envMaxAge) {
    const parsed = parseInt(envMaxAge, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return 86400; // 1 day in seconds
}

function getBaseCookieOptions() {
  return {
    name: getAdminCookieName(),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
}

export function setAdminAuthCookie(response: NextResponse, token: string): void {
  const base = getBaseCookieOptions();
  response.cookies.set({
    ...base,
    value: token,
    maxAge: getAdminCookieMaxAge(),
  });
}

export function clearAdminAuthCookie(response: NextResponse): void {
  const base = getBaseCookieOptions();
  response.cookies.set({
    ...base,
    value: "",
    maxAge: 0,
    expires: new Date(0),
  });
}

export function getAdminTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get(getAdminCookieName())?.value || null;
}
