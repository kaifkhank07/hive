import { listPublic } from "@/controllers/career-vacancy.controller";

export async function GET() {
  return listPublic();
}
