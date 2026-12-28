import { NextRequest } from "next/server";
import { list } from "@/controllers/career-lead.controller";

export async function GET(request: NextRequest) {
  return list(request);
}
