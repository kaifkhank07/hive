import type { Metadata } from "next";
import { SEO_CONFIG } from "@/config/seo";

export interface GenerateSEOOptions {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
}

function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return "/";
  const clean = trimmed.replace(/^\/+|\/+$/g, "");
  return `/${clean}`;
}

export function resolveCanonicalUrl(path?: string): string | undefined {
  if (path === undefined) return undefined;
  const normalized = normalizePath(path);
  return normalized === "/"
    ? SEO_CONFIG.siteUrl
    : `${SEO_CONFIG.siteUrl}${normalized}`;
}

export function resolveAbsoluteImageUrl(image?: string): string {
  const raw = image?.trim() || SEO_CONFIG.defaultImage;
  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }
  const cleanPath = raw.replace(/^\/+/, "");
  return `${SEO_CONFIG.siteUrl}/${cleanPath}`;
}

function formatSEOTitle(rawTitle?: string): {
  metadataTitle: Metadata["title"];
  resolvedTitle: string;
} {
  const trimmed = rawTitle?.trim();
  if (!trimmed) {
    return {
      metadataTitle: { absolute: SEO_CONFIG.defaultTitle },
      resolvedTitle: SEO_CONFIG.defaultTitle,
    };
  }

  const hasBrandSuffix = /\|\s*(?:the\s+)?hive(?:\s+hostels)?$/i.test(trimmed);
  if (hasBrandSuffix) {
    return {
      metadataTitle: { absolute: trimmed },
      resolvedTitle: trimmed,
    };
  }

  const withBrand = `${trimmed} | ${SEO_CONFIG.siteName}`;
  return {
    metadataTitle: { absolute: withBrand },
    resolvedTitle: withBrand,
  };
}

export function generateSEO(options: GenerateSEOOptions = {}): Metadata {
  const {
    title,
    description,
    image,
    path,
    keywords,
    noIndex = false,
    type = "website",
  } = options;

  const { metadataTitle, resolvedTitle } = formatSEOTitle(title);
  const resolvedDescription =
    description?.trim() || SEO_CONFIG.defaultDescription;
  const canonicalUrl = resolveCanonicalUrl(path);
  const absoluteImageUrl = resolveAbsoluteImageUrl(image);

  return {
    title: metadataTitle,
    description: resolvedDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl || SEO_CONFIG.siteUrl,
      siteName: SEO_CONFIG.siteName,
      type,
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [absoluteImageUrl],
    },
  };
}
