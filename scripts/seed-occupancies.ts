import { Occupancy } from "../src/models/occupancy.model";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface OccupancySeedItem {
  name: string;
  imagePath?: string;
  isActive?: boolean;
}

const OCCUPANCIES_SEED_DATA: OccupancySeedItem[] = [
  { name: "Single", isActive: true },
  { name: "Double", isActive: true },
  { name: "Triple", isActive: true },
  { name: "Premium Quad", isActive: true },
  { name: "Premium Triple", isActive: true },
  { name: "Quad", isActive: true },
  { name: "Premium Double", isActive: true },
  { name: "Bunk Bed", isActive: true },
  { name: "Twin", isActive: true },
  { name: "Small Double", isActive: true },
  { name: "Double (Window)", isActive: true },
];

export async function seedOccupancies(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of OCCUPANCIES_SEED_DATA) {
    const name = item.name.trim();
    const existing = await Occupancy.findOne({ name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const image = buildOptionalImage(item.imagePath);
    await Occupancy.create({
      name,
      ...(image ? { image } : {}),
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Occupancies",
    inserted,
    skipped,
    total: OCCUPANCIES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Occupancies", seedOccupancies);
}
