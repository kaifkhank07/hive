import { NextRequest } from "next/server";
import { listRelatedPublic } from "@/controllers/hostel.controller";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  return listRelatedPublic(request, context);
}
