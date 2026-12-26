import { Amenity } from "../src/models/amenity.model";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface AmenitySeedItem {
  name: string;
  imagePath?: string;
  isActive?: boolean;
}

const AMENITIES_SEED_DATA: AmenitySeedItem[] = [
  { name: "Four Meals", isActive: true },
  { name: "High-Speed Wi-Fi", isActive: true },
  { name: "Professional Housekeeping Service", isActive: true },
  { name: "Electricity Bills", isActive: true },
  { name: "Professional Laundry Service", isActive: true },
  { name: "Cafeteria", isActive: true },
  { name: "Vending Machine", isActive: true },
  { name: "Bicycle on Demand", isActive: true },
  { name: "Gymnassium", isActive: true },
  { name: "Wall Mirror", isActive: true },
  { name: "Comfortable Beds", isActive: true },
  { name: "Ceiling Fan", isActive: true },
  { name: "Sliding Window", isActive: true },
  { name: "Air Conditioning", isActive: true },
  { name: "Clean Washrooms", isActive: true },
  { name: "Waste Management", isActive: true },
  { name: "Spacious Cupboard", isActive: true },
  { name: "Delicious Meals", isActive: true },
  { name: "CCTV Surveillance 24x7", isActive: true },
  { name: "Doctor On Call 24x7", isActive: true },
  { name: "Rooftop Dining", isActive: true },
  { name: "Gym Facilities", isActive: true },
  { name: "Entertainment Zone", isActive: true },
  { name: "Biometric Security", isActive: true },
];

export async function seedAmenities(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of AMENITIES_SEED_DATA) {
    const name = item.name.trim();
    const existing = await Amenity.findOne({ name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const image = buildOptionalImage(item.imagePath);
    await Amenity.create({
      name,
      ...(image ? { image } : {}),
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Amenities",
    inserted,
    skipped,
    total: AMENITIES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Amenities", seedAmenities);
}
