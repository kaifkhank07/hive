import { Service } from "../src/models/service.model";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface ServiceSeedItem {
  name: string;
  imagePath?: string;
  isActive?: boolean;
}

const SERVICES_SEED_DATA: ServiceSeedItem[] = [
  { name: "Wall mirror", isActive: true },
  { name: "Comfortable beds", isActive: true },
  { name: "Ceiling fan", isActive: true },
  { name: "Sliding window", isActive: true },
  { name: "Clean washrooms", isActive: true },
  { name: "Waste management", isActive: true },
  { name: "Spacious cupboard", isActive: true },
];

export async function seedServices(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of SERVICES_SEED_DATA) {
    const name = item.name.trim();
    const existing = await Service.findOne({ name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const image = buildOptionalImage(item.imagePath);
    await Service.create({
      name,
      ...(image ? { image } : {}),
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Services",
    inserted,
    skipped,
    total: SERVICES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Services", seedServices);
}
