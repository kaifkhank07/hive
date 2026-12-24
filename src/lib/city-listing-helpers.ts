import type { Metadata } from "next";
import connectToDatabase from "@/lib/mongodb";
import { City } from "@/models/city.model";
import { Locality } from "@/models/locality.model";
import { Institute } from "@/models/institute.model";

export interface ResolvedCityListing {
  found: boolean;
  citySlug: string;
  cityName: string;
  imageUrl?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  localitySlug?: string;
  instituteSlug?: string;
  placeName?: string;
}

export async function resolveCityBySlug(
  citySlug: string
): Promise<ResolvedCityListing> {
  const normSlug = decodeURIComponent(citySlug || "")
    .toLowerCase()
    .trim();
  if (!normSlug) {
    return { found: false, citySlug: "", cityName: "" };
  }

  await connectToDatabase();
  const cityDoc = await City.findOne({ slug: normSlug, isActive: true }).lean();
  if (!cityDoc) {
    return { found: false, citySlug: normSlug, cityName: "" };
  }

  return {
    found: true,
    citySlug: cityDoc.slug,
    cityName: cityDoc.city,
    imageUrl: cityDoc.image?.url,
    metaTitle: cityDoc.metadata?.title,
    metaDescription: cityDoc.metadata?.description,
    metaKeywords: cityDoc.metadata?.keywords,
  };
}

export async function resolveCitySubListing(
  citySlug: string,
  subSlug: string,
  expectedType?: "locality" | "institute"
): Promise<ResolvedCityListing> {
  const base = await resolveCityBySlug(citySlug);
  if (!base.found) return base;

  const normSub = decodeURIComponent(subSlug || "")
    .toLowerCase()
    .trim();
  if (!normSub) {
    return { found: false, citySlug: base.citySlug, cityName: base.cityName };
  }

  await connectToDatabase();
  const cityDoc = await City.findOne({
    slug: base.citySlug,
    isActive: true,
  })
    .select("_id")
    .lean();
  if (!cityDoc) {
    return { found: false, citySlug: base.citySlug, cityName: base.cityName };
  }

  if (!expectedType || expectedType === "locality") {
    const loc = await Locality.findOne({
      city: cityDoc._id,
      slug: normSub,
      isActive: true,
    }).lean();
    if (loc) {
      return {
        ...base,
        localitySlug: loc.slug,
        placeName: loc.name,
      };
    }
  }

  if (!expectedType || expectedType === "institute") {
    const inst = await Institute.findOne({
      city: cityDoc._id,
      slug: normSub,
      isActive: true,
    }).lean();
    if (inst) {
      return {
        ...base,
        instituteSlug: inst.slug,
        placeName: inst.name,
      };
    }
  }

  return { found: false, citySlug: base.citySlug, cityName: base.cityName };
}

export function buildCityListingMetadata(params: {
  categoryLabel: string;
  cityName: string;
  canonicalPath: string;
  placeName?: string;
  cityMeta?: {
    title?: string;
    description?: string;
    keywords?: string[];
    imageUrl?: string;
  };
}): Metadata {
  const { categoryLabel, cityName, canonicalPath, placeName, cityMeta } = params;
  const locationLabel = placeName ? `${placeName}, ${cityName}` : cityName;

  const title =
    (!placeName && cityMeta?.title) ||
    `${categoryLabel} in ${locationLabel} | The Hive`;

  const description =
    (!placeName && cityMeta?.description) ||
    `Explore verified ${categoryLabel.toLowerCase()} in ${locationLabel} with The Hive. Fully furnished rooms, daily meals, high-speed Wi-Fi, laundry, and 24/7 security.`;

  const keywords =
    !placeName && cityMeta?.keywords && cityMeta.keywords.length > 0
      ? cityMeta.keywords
      : [
          `${categoryLabel.toLowerCase()} in ${locationLabel}`,
          `student accommodation ${locationLabel}`,
          `hostel near ${locationLabel}`,
          "The Hive",
        ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      type: "website",
      images: cityMeta?.imageUrl ? [{ url: cityMeta.imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: cityMeta?.imageUrl ? [cityMeta.imageUrl] : undefined,
    },
  };
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkColumn {
  title: string;
  links: FooterLinkItem[];
}

export async function getCityFooterColumns(rawCitySlug: string): Promise<{
  cityName: string;
  columns: FooterLinkColumn[];
} | null> {
  try {
    const city = decodeURIComponent(rawCitySlug || "").toLowerCase().trim();
    if (!city) return null;

    await connectToDatabase();
    const cityDoc = await City.findOne({ slug: city, isActive: true }).lean();
    if (!cityDoc) return null;

    const [localities, institutes] = await Promise.all([
      Locality.find({ city: cityDoc._id, isActive: true })
        .select("name slug")
        .sort({ name: 1 })
        .lean(),
      Institute.find({ city: cityDoc._id, isActive: true })
        .select("name slug")
        .sort({ name: 1 })
        .lean(),
    ]);

    const cityName = cityDoc.city;
    const columns: FooterLinkColumn[] = [
      {
        title: `PG in ${cityName}`,
        links: [
          { label: `PG in ${cityName}`, href: `/pg-listing/${city}` },
          { label: `Girls PG in ${cityName}`, href: `/girls-pg-listing/${city}` },
          { label: `Boys PG in ${cityName}`, href: `/boys-pg-listing/${city}` },
        ],
      },
      {
        title: `Hostels in ${cityName}`,
        links: [
          { label: `Hostels in ${cityName}`, href: `/hostel-listing/${city}` },
          { label: `Girls Hostels in ${cityName}`, href: `/girls-hostel-listing/${city}` },
          { label: `Boys Hostels in ${cityName}`, href: `/boys-hostel-listing/${city}` },
        ],
      },
    ];

    if (localities.length > 0) {
      columns.push({
        title: "Hostels by Locality",
        links: localities.flatMap((loc) => [
          { label: `Hostels in ${loc.name}`, href: `/hostel-listings/${loc.slug}/${city}` },
          { label: `Girls Hostels in ${loc.name}`, href: `/girls-hostel-listings/${loc.slug}/${city}` },
          { label: `Boys Hostels in ${loc.name}`, href: `/boys-hostel-listings/${loc.slug}/${city}` },
        ]),
      });

      columns.push({
        title: "PG by Locality",
        links: localities.flatMap((loc) => [
          { label: `PG in ${loc.name}`, href: `/pg-listings/${loc.slug}/${city}` },
          { label: `Girls PG in ${loc.name}`, href: `/girls-pg-listings/${loc.slug}/${city}` },
          { label: `Boys PG in ${loc.name}`, href: `/boys-pg-listings/${loc.slug}/${city}` },
        ]),
      });
    }

    if (institutes.length > 0) {
      columns.push({
        title: "Near Colleges",
        links: institutes.flatMap((inst) => [
          { label: `Hostels near ${inst.name}`, href: `/hostel_listings/${inst.slug}/${city}` },
          { label: `PG near ${inst.name}`, href: `/pg_listings/${inst.slug}/${city}` },
        ]),
      });
    }

    return { cityName, columns };
  } catch {
    return null;
  }
}
