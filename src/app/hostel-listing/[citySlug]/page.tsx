import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityListingPageShell from "@/components/citypages/CityListingPageShell";
import {
  buildCityListingMetadata,
  resolveCityBySlug,
} from "@/lib/city-listing-helpers";

export const instant = false;

interface PageProps {
  params: Promise<{ citySlug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { citySlug } = await params;
  const city = await resolveCityBySlug(citySlug);
  if (!city.found) {
    return { title: "City Not Found | The Hive" };
  }

  return buildCityListingMetadata({
    categoryLabel: "Hostels",
    cityName: city.cityName,
    canonicalPath: `/hostel-listing/${city.citySlug}`,
    cityMeta: {
      title: city.metaTitle,
      description: city.metaDescription,
      keywords: city.metaKeywords,
      imageUrl: city.imageUrl,
    },
  });
}

export default async function HostelListingCityPage({ params }: PageProps) {
  const { citySlug } = await params;
  const city = await resolveCityBySlug(citySlug);
  if (!city.found) {
    notFound();
  }

  return (
    <CityListingPageShell
      citySlug={city.citySlug}
      cityName={city.cityName}
      categoryLabel="Hostels"
    />
  );
}
