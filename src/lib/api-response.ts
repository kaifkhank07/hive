import { NextResponse } from "next/server";
import { ZodError } from "zod";
import type { ApiResponse } from "@/types/general.types";

export function apiSuccess<T>(
  data?: T,
  message = "Success",
  status = 200,
  headers?: HeadersInit
): NextResponse<ApiResponse<T>> {
  const body: ApiResponse<T> = {
    success: true,
    message,
    ...(data !== undefined && { data }),
  };
  return NextResponse.json(body, { status, headers });
}

export function apiError(
  message = "An error occurred",
  status = 400,
  errors?: unknown,
  headers?: HeadersInit
): NextResponse<ApiResponse> {
  const body: ApiResponse = {
    success: false,
    message,
    ...(errors !== undefined && { errors }),
  };
  return NextResponse.json(body, { status, headers });
}

export function formatZodErrors(error: ZodError): Record<string, string> {
  const formatted: Record<string, string> = {};
  for (const issue of error.issues) {
    const path = issue.path.join(".") || "root";
    if (!formatted[path]) {
      formatted[path] = issue.message;
    }
  }
  return formatted;
}

export class AppError extends Error {
  public statusCode: number;
  public errors?: unknown;

  constructor(message: string, statusCode = 400, errors?: unknown) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = errors;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
