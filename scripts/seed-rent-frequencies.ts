import { RentFrequency } from "../src/models/rent-frequency.model";
import {
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface RentFrequencySeedItem {
  name: string;
  isActive?: boolean;
}

const RENT_FREQUENCIES_SEED_DATA: RentFrequencySeedItem[] = [
  { name: "Monthly", isActive: true },
  { name: "Quarterly", isActive: true },
  { name: "Semi-Annually", isActive: true },
  { name: "Annually", isActive: true },
];

export async function seedRentFrequencies(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of RENT_FREQUENCIES_SEED_DATA) {
    const name = item.name.trim();
    const existing = await RentFrequency.findOne({ name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    await RentFrequency.create({
      name,
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Rent Frequencies",
    inserted,
    skipped,
    total: RENT_FREQUENCIES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Rent Frequencies", seedRentFrequencies);
}
