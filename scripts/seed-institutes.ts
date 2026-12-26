import mongoose from "mongoose";
import { Institute } from "../src/models/institute.model";
import type { ICityDocument } from "../src/models/city.model";
import { generateUniqueSlug } from "../src/lib/slug";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface InstituteSeedItem {
  name: string;
  citySlug: string;
  imagePath?: string;
  isActive?: boolean;
}

const INSTITUTES_SEED_DATA: InstituteSeedItem[] = [
  // Mumbai
  { name: "NMIMS Mumbai", citySlug: "mumbai", isActive: true },
  { name: "Mithibai College", citySlug: "mumbai", isActive: true },
  { name: "DJ Sanghvi College of Engineering", citySlug: "mumbai", isActive: true },
  { name: "UPG College", citySlug: "mumbai", isActive: true },
  { name: "St. Xavier's College", citySlug: "mumbai", isActive: true },

  // Noida
  { name: "Amity University Noida", citySlug: "noida", isActive: true },
  { name: "Jaypee Institute of Information Technology", citySlug: "noida", isActive: true },

  // Ahmedabad
  { name: "Ahmedabad University", citySlug: "ahmedabad", isActive: true },
  { name: "Nirma University", citySlug: "ahmedabad", isActive: true },
  { name: "CEPT University", citySlug: "ahmedabad", isActive: true },

  // Pune
  { name: "Symbiosis International University", citySlug: "pune", isActive: true },
  { name: "MIT World Peace University", citySlug: "pune", isActive: true },

  // Jalandhar
  // { name: "Christ University", citySlug: "jalandhar", isActive: true },
  // { name: "Jain University", citySlug: "jalandhar", isActive: true },
];

export async function seedInstitutes(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  const CityModel = mongoose.model<ICityDocument>("City");
  const cityIdBySlug = new Map<string, mongoose.Types.ObjectId>();

  for (const item of INSTITUTES_SEED_DATA) {
    const citySlug = item.citySlug.trim().toLowerCase();
    let cityId = cityIdBySlug.get(citySlug);

    if (!cityId) {
      const cityDoc = await CityModel.findOne({ slug: citySlug })
        .select("_id")
        .lean();
      if (!cityDoc) {
        throw new Error(
          `City with slug "${citySlug}" not found. Run seed:cities before seed:institutes.`
        );
      }
      cityId = cityDoc._id;
      cityIdBySlug.set(citySlug, cityId);
    }

    const name = item.name.trim();
    const existing = await Institute.findOne({ city: cityId, name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const slug = await generateUniqueSlug(Institute, name);
    const image = buildOptionalImage(item.imagePath);

    await Institute.create({
      name,
      slug,
      city: cityId,
      ...(image ? { image } : {}),
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Institutes",
    inserted,
    skipped,
    total: INSTITUTES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Institutes", seedInstitutes);
}
