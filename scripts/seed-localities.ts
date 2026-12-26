import mongoose from "mongoose";
import { Locality } from "../src/models/locality.model";
import type { ICityDocument } from "../src/models/city.model";
import { generateUniqueSlug } from "../src/lib/slug";
import {
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface LocalitySeedItem {
  name: string;
  citySlug: string;
  isActive?: boolean;
}

const LOCALITIES_SEED_DATA: LocalitySeedItem[] = [
  // Mumbai
  { name: "Vile Parle West", citySlug: "mumbai", isActive: true },
  { name: "Vile Parle East", citySlug: "mumbai", isActive: true },
  { name: "Churchgate", citySlug: "mumbai", isActive: true },
  { name: "Juhu", citySlug: "mumbai", isActive: true },

  // Noida
  { name: "Raipur Khadar", citySlug: "noida", isActive: true },
  { name: "Sector 15", citySlug: "noida", isActive: true },
  { name: "Sector 16", citySlug: "noida", isActive: true },

  // Ahmedabad
  { name: "Paldi", citySlug: "ahmedabad", isActive: true },
  { name: "Navrangpura", citySlug: "ahmedabad", isActive: true },
  { name: "Law Garden", citySlug: "ahmedabad", isActive: true },
  { name: "Ambawadi", citySlug: "ahmedabad", isActive: true },

  // Pune
  { name: "Koregaon Park", citySlug: "pune", isActive: true },

  // Jalandhar
  { name: "Phagwara", citySlug: "jalandhar", isActive: true },
];

export async function seedLocalities(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  const CityModel = mongoose.model<ICityDocument>("City");
  const cityIdBySlug = new Map<string, mongoose.Types.ObjectId>();

  for (const item of LOCALITIES_SEED_DATA) {
    const citySlug = item.citySlug.trim().toLowerCase();
    let cityId = cityIdBySlug.get(citySlug);

    if (!cityId) {
      const cityDoc = await CityModel.findOne({ slug: citySlug })
        .select("_id")
        .lean();
      if (!cityDoc) {
        throw new Error(
          `City with slug "${citySlug}" not found. Run seed:cities before seed:localities.`
        );
      }
      cityId = cityDoc._id;
      cityIdBySlug.set(citySlug, cityId);
    }

    const name = item.name.trim();
    const existing = await Locality.findOne({ city: cityId, name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const slug = await generateUniqueSlug(Locality, name);
    await Locality.create({
      name,
      slug,
      city: cityId,
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Localities",
    inserted,
    skipped,
    total: LOCALITIES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Localities", seedLocalities);
}
