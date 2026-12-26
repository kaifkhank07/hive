import { Room } from "../src/models/room.model";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface RoomTypeSeedItem {
  name: string;
  imagePath?: string;
  isActive?: boolean;
}

const ROOM_TYPES_SEED_DATA: RoomTypeSeedItem[] = [
  { name: "Standard Room", isActive: true },
  { name: "Deluxe Room", isActive: true },
  { name: "AC Room", isActive: true },
  { name: "Non-AC Room", isActive: true },
  { name: "Attached Washroom", isActive: true },
  { name: "Balcony Room", isActive: true },
];

export async function seedRoomTypes(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of ROOM_TYPES_SEED_DATA) {
    const name = item.name.trim();
    const existing = await Room.findOne({ name })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const image = buildOptionalImage(item.imagePath);
    await Room.create({
      name,
      ...(image ? { image } : {}),
      isActive: item.isActive ?? true,
    });
    inserted += 1;
  }

  return {
    module: "Room Types",
    inserted,
    skipped,
    total: ROOM_TYPES_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Room Types", seedRoomTypes);
}
