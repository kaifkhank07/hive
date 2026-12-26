import dotenv from "dotenv";
dotenv.config();

import { pathToFileURL } from "node:url";
import mongoose from "mongoose";
import connectToDatabase from "../src/lib/mongodb";
import type { IFileOption } from "../src/types/general.types";

export interface SeedResult {
  module: string;
  inserted: number;
  skipped: number;
  total: number;
}

export function buildOptionalImage(imagePath?: string): IFileOption | undefined {
  const trimmed = imagePath?.trim();
  if (!trimmed) return undefined;
  return {
    url: trimmed,
    publickey: trimmed,
  };
}

export function isDirectExecution(metaUrl: string): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  return metaUrl === pathToFileURL(entry).href;
}

export async function runStandaloneSeed(
  moduleName: string,
  seedFn: () => Promise<SeedResult>
): Promise<void> {
  try {
    await connectToDatabase();
    const result = await seedFn();
    console.log(
      `[${result.module}] Done — Inserted: ${result.inserted}, Skipped: ${result.skipped}, Total processed: ${result.total}`
    );
    process.exitCode = 0;
  } catch (error) {
    console.error(`[${moduleName}] Seed failed:`, error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}
