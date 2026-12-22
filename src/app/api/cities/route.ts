import { NextRequest } from "next/server";
import { listPublic } from "@/controllers/city.controller";

export async function GET(request: NextRequest) {
  return listPublic(request);
}
