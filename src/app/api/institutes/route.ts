import { NextRequest } from "next/server";
import { listPublic } from "@/controllers/institute.controller";

export async function GET(request: NextRequest) {
  return listPublic(request);
}
