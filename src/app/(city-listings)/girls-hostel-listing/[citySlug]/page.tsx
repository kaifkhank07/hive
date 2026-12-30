import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityListingPageShell from "@/components/citypages/CityListingPageShell";
import { buildCityListingMetadata, resolveCityBySlug } from "@/lib/city-listing-helpers";

export const instant = false;

interface PageProps {
  params: Promise<{ citySlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { citySlug } = await params;
  const city = await resolveCityBySlug(citySlug);
  if (!city.found) return { title: "City Not Found | The Hive" };
  return buildCityListingMetadata({
    categoryLabel: "Girls Hostels",
    cityName: city.cityName,
    canonicalPath: `/girls-hostel-listing/${city.citySlug}`,
    cityMeta: { imageUrl: city.imageUrl },
  });
}

export default async function GirlsHostelListingCityPage({ params }: PageProps) {
  const { citySlug } = await params;
  const city = await resolveCityBySlug(citySlug);
  if (!city.found) notFound();
  return (
    <CityListingPageShell
      citySlug={city.citySlug}
      cityName={city.cityName}
      initialGender="girls"
      categoryLabel="Girls Hostels"
    />
  );
}
