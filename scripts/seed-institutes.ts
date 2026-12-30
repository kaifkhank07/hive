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
  { name: "St. Xavier's College", citySlug: "mumbai", isActive: true },
  { name: "HR College of Commerce", citySlug: "mumbai", isActive: true },
  { name: "Raheja School of Architecture", citySlug: "mumbai", isActive: true },
  { name: "Jai Hind College", citySlug: "mumbai", isActive: true },
  { name: "Government Law College", citySlug: "mumbai", isActive: true },
  { name: "Sydenham College", citySlug: "mumbai", isActive: true },
  { name: "Wilson College", citySlug: "mumbai", isActive: true },
  { name: "Sophia College", citySlug: "mumbai", isActive: true },
  { name: "Mukesh Patel College of Engineering", citySlug: "mumbai", isActive: true },
  { name: "NM College", citySlug: "mumbai", isActive: true },
  { name: "UPG College", citySlug: "mumbai", isActive: true },
  { name: "Mithibai College", citySlug: "mumbai", isActive: true },
  { name: "KC College", citySlug: "mumbai", isActive: true },
  { name: "ISME", citySlug: "mumbai", isActive: true },
  { name: "ISDI", citySlug: "mumbai", isActive: true },

  // Noida
  { name: "Amity University", citySlug: "noida", isActive: true },

  // Ahmedabad
  { name: "GLS College", citySlug: "ahmedabad", isActive: true },
  { name: "Silver Oak College of Engineering and Technology", citySlug: "ahmedabad", isActive: true },
  { name: "St. Xavier's College, Ahmedabad", citySlug: "ahmedabad", isActive: true },
  { name: "CEPT University", citySlug: "ahmedabad", isActive: true },
  { name: "Ahmedabad University", citySlug: "ahmedabad", isActive: true },
  { name: "Gujarat University", citySlug: "ahmedabad", isActive: true },
  { name: "HL College of Commerce", citySlug: "ahmedabad", isActive: true },
  { name: "SMPIC", citySlug: "ahmedabad", isActive: true },

  // Pune
  // { name: "Symbiosis International University", citySlug: "pune", isActive: true },
  // { name: "MIT World Peace University", citySlug: "pune", isActive: true },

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
