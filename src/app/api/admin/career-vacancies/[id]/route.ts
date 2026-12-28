import { NextRequest } from "next/server";
import {
  getById,
  update,
  deleteCareerVacancy,
} from "@/controllers/career-vacancy.controller";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return getById(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return update(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return deleteCareerVacancy(request, context);
}
