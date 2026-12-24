export function getS3BucketName(): string | undefined {
  const mode = (process.env.APP_ENV || "development").trim().toLowerCase();
  if (mode === "production") {
    return process.env.AWS_S3_BUCKET_NAME?.trim() || undefined;
  }
  return process.env.AWS_S3_TESTING_BUCKET_NAME?.trim() || undefined;
}

function buildS3Url(key: string): string | null {
  const cleanKey = key.replace(/^\/+/, "");
  const encodedKey = cleanKey
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  const cloudFrontDomain = process.env.AWS_CLOUDFRONT_DOMAIN;

  if (cloudFrontDomain && cloudFrontDomain.trim().length > 0) {
    const domain = cloudFrontDomain
      .replace(/^https?:\/\//, "")
      .replace(/\/+$/, "");
    return `https://${domain}/${encodedKey}`;
  }

  const bucket = getS3BucketName();

  const region = process.env.AWS_REGION;

  if (!bucket) {
    return null;
  }

  return `https://${bucket}.s3.${region}.amazonaws.com/${encodedKey}`;
}

export function getMediaUrl(keyOrUrl?: string | null): string | null {
  if (!keyOrUrl || typeof keyOrUrl !== "string") {
    return null;
  }

  const trimmed = keyOrUrl.trim();
  if (trimmed === "") {
    return null;
  }

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return buildS3Url(trimmed);
}
