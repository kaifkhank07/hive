import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityListingPageShell from "@/components/citypages/CityListingPageShell";
import { buildCityListingMetadata, resolveCitySubListing } from "@/lib/city-listing-helpers";

export const instant = false;

interface PageProps {
  params: Promise<{ localitySlug: string; citySlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { localitySlug, citySlug } = await params;
  const listing = await resolveCitySubListing(citySlug, localitySlug, "locality");
  if (!listing.found) return { title: "Page Not Found | The Hive" };
  return buildCityListingMetadata({
    categoryLabel: "Girls Hostels",
    cityName: listing.cityName,
    placeName: listing.placeName,
    canonicalPath: `/girls-hostel-listings/${listing.localitySlug}/${listing.citySlug}`,
    cityMeta: { imageUrl: listing.imageUrl },
  });
}

export default async function GirlsHostelListingsLocalityCityPage({ params }: PageProps) {
  const { localitySlug, citySlug } = await params;
  const listing = await resolveCitySubListing(citySlug, localitySlug, "locality");
  if (!listing.found) notFound();
  return (
    <CityListingPageShell
      citySlug={listing.citySlug}
      cityName={listing.cityName}
      initialGender="girls"
      initialLocalitySlug={listing.localitySlug}
      placeName={listing.placeName}
      categoryLabel="Girls Hostels"
    />
  );
}
