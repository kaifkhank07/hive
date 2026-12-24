import { NextRequest } from "next/server";
import { listPublic } from "@/controllers/locality.controller";

export async function GET(request: NextRequest) {
  return listPublic(request);
}
