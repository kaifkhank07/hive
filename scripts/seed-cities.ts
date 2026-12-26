import { City } from "../src/models/city.model";
import { generateUniqueSlug } from "../src/lib/slug";
import type { ISeoMetadata } from "../src/types/general.types";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface CitySeedItem {
  country: string;
  state: string;
  city: string;
  imagePath?: string;
  sortOrder?: number;
  isActive?: boolean;
  metadata?: ISeoMetadata;
}

const CITIES_SEED_DATA: CitySeedItem[] = [
  {
    country: "India",
    state: "Maharashtra",
    city: "Mumbai",
    sortOrder: 1,
    isActive: true,
  },
  {
    country: "India",
    state: "Uttar Pradesh",
    city: "Noida",
    sortOrder: 2,
    isActive: true,
  },
  {
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
    sortOrder: 3,
    isActive: true,
  },
  {
    country: "India",
    state: "Maharashtra",
    city: "Pune",
    sortOrder: 4,
    isActive: true,
  },
  {
    country: "India",
    state: "Karnataka",
    city: "Bengaluru",
    sortOrder: 5,
    isActive: true,
  },
];

export async function seedCities(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of CITIES_SEED_DATA) {
    const country = item.country.trim();
    const state = item.state.trim();
    const city = item.city.trim();

    const existing = await City.findOne({ country, state, city })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const slug = await generateUniqueSlug(City, city);
    const image = buildOptionalImage(item.imagePath);

    await City.create({
      country,
      state,
      city,
      slug,
      ...(image ? { image } : {}),
      sortOrder: item.sortOrder ?? 0,
      isActive: item.isActive ?? true,
      ...(item.metadata ? { metadata: item.metadata } : {}),
    });
    inserted += 1;
  }

  return {
    module: "Cities",
    inserted,
    skipped,
    total: CITIES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Cities", seedCities);
}
