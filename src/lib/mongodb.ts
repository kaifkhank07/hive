import mongoose from "mongoose";
import { createLogger } from "@/lib/logger";

const logger = createLogger("MongoDB");

function resolveDbName(): string {
  const mode = (process.env.NODE_ENV || "development")
    .trim()
    .toLowerCase();

  if (mode === "production") {
    return process.env.MONGODB_PRO_DB?.trim() || "production";
  }

  return process.env.MONGODB_DEV_DB?.trim() || "development";
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  const dbName = resolveDbName();

  try {
    const conn = await mongoose.connect(uri, { dbName });
    logger.info("Connected to MongoDB", { operation: "connect", dbName });
    return conn;
  } catch (error) {
    logger.error("MongoDB connection failed", error, { operation: "connect", dbName });
    throw new Error("Unable to connect to the database.");
  }
}

export default connectToDatabase;
