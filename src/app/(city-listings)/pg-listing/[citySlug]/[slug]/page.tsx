import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityListingPageShell from "@/components/citypages/CityListingPageShell";
import { buildCityListingMetadata, resolveCitySubListing } from "@/lib/city-listing-helpers";

export const instant = false;

interface PageProps {
  params: Promise<{ citySlug: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { citySlug, slug } = await params;
  const listing = await resolveCitySubListing(citySlug, slug);
  if (!listing.found) return { title: "Page Not Found | The Hive" };
  return buildCityListingMetadata({
    categoryLabel: "PG Accommodation",
    cityName: listing.cityName,
    placeName: listing.placeName,
    canonicalPath: `/pg-listing/${listing.citySlug}/${encodeURIComponent(slug)}`,
    cityMeta: { imageUrl: listing.imageUrl },
  });
}

export default async function PgListingSubPage({ params }: PageProps) {
  const { citySlug, slug } = await params;
  const listing = await resolveCitySubListing(citySlug, slug);
  if (!listing.found) notFound();
  return (
    <CityListingPageShell
      citySlug={listing.citySlug}
      cityName={listing.cityName}
      initialLocalitySlug={listing.localitySlug}
      initialInstituteSlug={listing.instituteSlug}
      placeName={listing.placeName}
      categoryLabel="PG Accommodation"
    />
  );
}
