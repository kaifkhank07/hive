import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityListingPageShell from "@/components/citypages/CityListingPageShell";
import { buildCityListingMetadata, resolveCitySubListing } from "@/lib/city-listing-helpers";

export const instant = false;

interface PageProps {
  params: Promise<{ instituteSlug: string; citySlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { instituteSlug, citySlug } = await params;
  const listing = await resolveCitySubListing(citySlug, instituteSlug, "institute");
  if (!listing.found) return { title: "Page Not Found | The Hive" };
  return buildCityListingMetadata({
    categoryLabel: "Hostels near",
    cityName: listing.cityName,
    placeName: listing.placeName,
    canonicalPath: `/hostel_listings/${listing.instituteSlug}/${listing.citySlug}`,
    cityMeta: { imageUrl: listing.imageUrl },
  });
}

export default async function HostelListingsInstituteCityPage({ params }: PageProps) {
  const { instituteSlug, citySlug } = await params;
  const listing = await resolveCitySubListing(citySlug, instituteSlug, "institute");
  if (!listing.found) notFound();
  return (
    <CityListingPageShell
      citySlug={listing.citySlug}
      cityName={listing.cityName}
      initialInstituteSlug={listing.instituteSlug}
      placeName={listing.placeName}
      categoryLabel="Hostels"
    />
  );
}
