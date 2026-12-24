import crypto from "crypto";
import { NextRequest } from "next/server";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { AppError } from "@/lib/api-response";
import { createLogger } from "@/lib/logger";
import { getMediaUrl, getS3BucketName } from "@/lib/media";
import connectToDatabase from "@/lib/mongodb";
import { Blog } from "@/models/blog.model";
import { City } from "@/models/city.model";
import { Amenity } from "@/models/amenity.model";
import { Occupancy } from "@/models/occupancy.model";
import { Room } from "@/models/room.model";
import { Service } from "@/models/service.model";
import { Hostel } from "@/models/hostel.model";
import type { IFileOption } from "@/types/general.types";

const logger = createLogger("S3Service");

export const MAX_IMAGE_SIZE = parseInt(
  process.env.MAX_IMAGE_SIZE_BYTES || String(10 * 1024 * 1024),
  10
);
export const MAX_PDF_SIZE = parseInt(
  process.env.MAX_PDF_SIZE_BYTES || String(25 * 1024 * 1024),
  10
);

interface S3Config {
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
}

let cachedS3Client: S3Client | null = null;

function getS3Config(): S3Config {
  const region = process.env.AWS_REGION;
  const bucket = getS3BucketName();
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

  if (!region || !bucket || !accessKeyId || !secretAccessKey) {
    logger.error("AWS S3 configuration missing in environment variables", {
      operation: "getS3Config",
      hasRegion: Boolean(region),
      hasBucket: Boolean(bucket),
      hasAccessKey: Boolean(accessKeyId),
      hasSecretKey: Boolean(secretAccessKey),
    });
    throw new AppError("AWS S3 service is not configured on the server.", 500);
  }

  return { region, bucket, accessKeyId, secretAccessKey };
}

export function getS3Client(): S3Client {
  if (cachedS3Client) {
    return cachedS3Client;
  }

  const config = getS3Config();
  cachedS3Client = new S3Client({
    region: config.region,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });

  return cachedS3Client;
}

export const ALLOWED_MIME_TYPES: Record<
  string,
  { ext: string; category: "image" | "pdf" }
> = {
  "image/jpeg": { ext: "jpg", category: "image" },
  "image/png": { ext: "png", category: "image" },
  "image/webp": { ext: "webp", category: "image" },
  "image/gif": { ext: "gif", category: "image" },
  "image/svg+xml": { ext: "svg", category: "image" },
  "application/pdf": { ext: "pdf", category: "pdf" },
};

export function verifyMagicBytes(buffer: Buffer, declaredMime: string): boolean {
  if (buffer.length < 4) return false;

  if (declaredMime === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (declaredMime === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  if (declaredMime === "image/gif") {
    const header = buffer.subarray(0, 6).toString("ascii");
    return header === "GIF87a" || header === "GIF89a";
  }

  if (declaredMime === "image/webp") {
    if (buffer.length < 12) return false;
    const riff = buffer.subarray(0, 4).toString("ascii");
    const webp = buffer.subarray(8, 12).toString("ascii");
    return riff === "RIFF" && webp === "WEBP";
  }

  if (declaredMime === "application/pdf") {
    return buffer.subarray(0, 4).toString("ascii") === "%PDF";
  }

  if (declaredMime === "image/svg+xml") {
    const snippet = buffer.subarray(0, 200).toString("utf8").trim().toLowerCase();
    return snippet.includes("<svg") || snippet.includes("<?xml");
  }

  return false;
}

export function validateFileContent(
  buffer: Buffer,
  mimeType: string,
  fileName: string
): { ext: string; category: "image" | "pdf" } {
  const mimeConfig = ALLOWED_MIME_TYPES[mimeType.toLowerCase()];
  if (!mimeConfig) {
    throw new AppError(
      `Unsupported file type "${mimeType}". Allowed formats are JPEG, PNG, WebP, GIF, SVG, and PDF.`,
      400
    );
  }

  const maxSize = mimeConfig.category === "image" ? MAX_IMAGE_SIZE : MAX_PDF_SIZE;
  if (buffer.length > maxSize) {
    const maxMb = Math.round(maxSize / (1024 * 1024));
    throw new AppError(
      `File "${fileName}" exceeds maximum allowed size of ${maxMb}MB.`,
      413
    );
  }

  if (!verifyMagicBytes(buffer, mimeType.toLowerCase())) {
    throw new AppError(
      `File "${fileName}" does not match declared type "${mimeType}".`,
      400
    );
  }

  return mimeConfig;
}

export function generateS3Key(
  category: "image" | "pdf",
  folder: string,
  extension: string
): string {
  const sanitizedFolder =
    folder
      .toLowerCase()
      .split("/")
      .map((segment) => segment.replace(/[^a-z0-9_-]/g, ""))
      .filter(Boolean)
      .join("/") || "general";
  const prefix = category === "image" ? "images" : "pdfs";
  const uniqueId = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;
  const cleanExt = extension.replace(/^\.+/, "");

  return `${prefix}/${sanitizedFolder}/${uniqueId}.${cleanExt}`;
}

export async function uploadFileToS3(params: {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  folder?: string;
}): Promise<{
  file: IFileOption;
  url: string;
  size: number;
  mimeType: string;
  originalName: string;
}> {
  const { buffer, originalName, mimeType, folder = "general" } = params;
  const { ext, category } = validateFileContent(buffer, mimeType, originalName);
  const key = generateS3Key(category, folder, ext);
  const config = getS3Config();
  const client = getS3Client();

  logger.info("Uploading file to S3", {
    operation: "uploadFileToS3",
    key,
    size: buffer.length,
    mimeType,
  });

  await client.send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
      Metadata: {
        originalName: encodeURIComponent(originalName),
        uploadedAt: new Date().toISOString(),
      },
    })
  );

  const url =
    getMediaUrl(key) ||
    `https://${config.bucket}.s3.${config.region}.amazonaws.com/${key}`;

  logger.info("File uploaded to S3", { operation: "uploadFileToS3", key });

  return {
    file: { url, publickey: key },
    url,
    size: buffer.length,
    mimeType,
    originalName,
  };
}

export async function deleteFileFromS3(key: string): Promise<boolean> {
  if (!key || typeof key !== "string" || key.trim() === "") {
    return false;
  }

  try {
    const config = getS3Config();
    const client = getS3Client();

    await client.send(
      new DeleteObjectCommand({
        Bucket: config.bucket,
        Key: key,
      })
    );

    logger.info("Deleted file from S3", { operation: "deleteFileFromS3", key });
    return true;
  } catch (error) {
    logger.warn("Failed to delete file from S3", {
      operation: "deleteFileFromS3",
      key,
      error: error instanceof Error ? error.message : String(error),
    });
    return false;
  }
}

export async function isS3KeyReferencedInDb(
  key: string,
  excludeDocId?: string
): Promise<boolean> {
  if (!key) return false;

  await connectToDatabase();

  const filter = (field: string) =>
    excludeDocId ? { [field]: key, _id: { $ne: excludeDocId } } : { [field]: key };

  const [cityMatch, amenityMatch, occupancyMatch, roomMatch, serviceMatch, blogMatch, hostelMatch] =
    await Promise.all([
      City.exists(filter("image.publickey")),
      Amenity.exists(filter("image.publickey")),
      Occupancy.exists(filter("image.publickey")),
      Room.exists(filter("image.publickey")),
      Service.exists(filter("image.publickey")),
      Blog.exists(filter("image.publickey")),
      Hostel.exists({
        $or: [
          filter("frontImage.publickey"),
          filter("galleryImages.publickey"),
          filter("brochure.publickey"),
        ],
      }),
    ]);

  return Boolean(
    cityMatch ||
      amenityMatch ||
      occupancyMatch ||
      roomMatch ||
      serviceMatch ||
      blogMatch ||
      hostelMatch
  );
}

export async function safeDeleteS3File(
  key: string,
  excludeDocId?: string
): Promise<boolean> {
  if (!key) return false;

  const isReferenced = await isS3KeyReferencedInDb(key, excludeDocId);
  if (isReferenced) {
    logger.info("Skipping S3 deletion: key still referenced in DB", {
      operation: "safeDeleteS3File",
      key,
    });
    return false;
  }

  return deleteFileFromS3(key);
}

export async function uploadS3File(
  input: unknown,
  folder = "general"
): Promise<IFileOption | undefined> {
  if (!input) return undefined;

  if (
    typeof input === "object" &&
    input !== null &&
    "publickey" in input &&
    typeof (input as { publickey: unknown }).publickey === "string"
  ) {
    const raw = input as { publickey: string; url?: string };
    return {
      url: raw.url || getMediaUrl(raw.publickey) || "",
      publickey: raw.publickey,
    };
  }

  if (
    input instanceof Blob ||
    (typeof input === "object" && input !== null && "arrayBuffer" in input)
  ) {
    const file = input as Blob & { name?: string };
    const buffer = Buffer.from(await file.arrayBuffer());
    const originalName =
      typeof file.name === "string" && file.name.length > 0 ? file.name : "upload";
    const mimeType = file.type || "application/octet-stream";

    const result = await uploadFileToS3({
      buffer,
      originalName,
      mimeType,
      folder,
    });
    return result.file;
  }

  if (typeof input === "string" && input.startsWith("data:")) {
    const matches = input.match(/^data:([^;]+);base64,(.+)$/);
    if (matches) {
      const buffer = Buffer.from(matches[2], "base64");
      const result = await uploadFileToS3({
        buffer,
        originalName: "upload",
        mimeType: matches[1],
        folder,
      });
      return result.file;
    }
  }

  if (typeof input === "string" && input.trim().length > 0) {
    const key = input.trim();
    return { url: getMediaUrl(key) || "", publickey: key };
  }

  return undefined;
}

export async function uploadMultipleS3Files(
  inputs: unknown,
  folder = "general"
): Promise<IFileOption[]> {
  if (!inputs) return [];
  const list = Array.isArray(inputs) ? inputs : [inputs];
  const results: IFileOption[] = [];
  for (const item of list) {
    const uploaded = await uploadS3File(item, folder);
    if (uploaded) {
      results.push(uploaded);
    }
  }
  return results;
}

export async function parseRequestBody(
  request: NextRequest
): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const body: Record<string, unknown> = {};

    const jsonEnvelope =
      formData.get("data") || formData.get("payload") || formData.get("json");
    if (jsonEnvelope && typeof jsonEnvelope === "string") {
      try {
        const parsed = JSON.parse(jsonEnvelope);
        if (typeof parsed === "object" && parsed !== null) {
          Object.assign(body, parsed);
        }
      } catch {
        // Ignore invalid JSON envelope
      }
    }

    const uniqueKeys = Array.from(new Set(formData.keys()));
    for (const rawKey of uniqueKeys) {
      if (rawKey === "data" || rawKey === "payload" || rawKey === "json") continue;

      const cleanKey = rawKey.endsWith("[]") ? rawKey.slice(0, -2) : rawKey;
      const values = formData.getAll(rawKey).filter((val) => {
        if (
          typeof val === "object" &&
          val !== null &&
          "size" in val &&
          typeof (val as { size: unknown }).size === "number"
        ) {
          return (val as { size: number }).size > 0;
        }
        return true;
      });

      if (values.length === 0) continue;

      const parseSingleValue = (val: unknown): unknown => {
        if (typeof val !== "string") return val;
        const trimmed = val.trim();
        if (trimmed === "true") return true;
        if (trimmed === "false") return false;
        if (trimmed === "null") return null;
        if (trimmed === "undefined") return undefined;

        if (
          (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
          (trimmed.startsWith("[") && trimmed.endsWith("]"))
        ) {
          try {
            return JSON.parse(trimmed);
          } catch {
            return trimmed;
          }
        }

        const numericFields = [
          "rent",
          "sortOrder",
          "rating",
          "latitude",
          "longitude",
          "minRent",
          "maxRent",
        ];
        if (
          numericFields.includes(cleanKey) &&
          trimmed !== "" &&
          !Number.isNaN(Number(trimmed))
        ) {
          return Number(trimmed);
        }

        return trimmed;
      };

      if (rawKey.endsWith("[]") || cleanKey === "galleryImages") {
        const parsedValues = values.map(parseSingleValue);
        body[cleanKey] =
          parsedValues.length === 1 && Array.isArray(parsedValues[0])
            ? parsedValues[0]
            : parsedValues;
      } else {
        body[cleanKey] =
          values.length > 1
            ? values.map(parseSingleValue)
            : parseSingleValue(values[0]);
      }
    }

    return body;
  }

  return (await request.json().catch(() => ({}))) as Record<string, unknown>;
}
