import mongoose from "mongoose";
import { Hostel } from "../src/models/hostel.model";
import { City } from "../src/models/city.model";
import { Locality } from "../src/models/locality.model";
import { Institute } from "../src/models/institute.model";
import { Amenity } from "../src/models/amenity.model";
import { Occupancy } from "../src/models/occupancy.model";
import { Room } from "../src/models/room.model";
import { Service } from "../src/models/service.model";
import { RentFrequency } from "../src/models/rent-frequency.model";
import { generateUniqueSlug } from "../src/lib/slug";
import type { IHostelFaq, TenantType } from "../src/types/hostel.types";
import type { ISeoMetadata } from "../src/types/general.types";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface HostelSeedItem {
  title: string;
  subtitle: string;
  tenantType: TenantType;
  isActive?: boolean;
  frontImagePath: string;
  galleryImagePaths: string[];
  rentAmount: number;
  rentFrequencyName: string;
  citySlug: string;
  localityNames: string[];
  address: string;
  latitude?: number;
  longitude?: number;
  amenityNames: string[];
  occupancyNames: string[];
  roomNames: string[];
  serviceNames: string[];
  institutes: Array<{ name: string; distance?: string }>;
  rating: { star: number; userCount: number };
  description: string;
  faqs: IHostelFaq[];
  metadata?: ISeoMetadata;
}

const HOSTELS_SEED_DATA: HostelSeedItem[] = [
  {
    title: "The Hive Bayside",
    subtitle: "Fully furnished student residences minutes from NMIMS & Mithibai",
    tenantType: "girls",
    isActive: true,
    frontImagePath: "/Images/image-01.jpg",
    galleryImagePaths: [
      "/Images/image-02.jpg",
      "/Images/image-03.jpg",
      "/Images/image-07.jpg",
    ],
    rentAmount: 24500,
    rentFrequencyName: "Monthly",
    citySlug: "mumbai",
    localityNames: ["Vile Parle West", "Juhu"],
    address: "14, Dadabhai Road, Vile Parle West, Mumbai, Maharashtra 400056",
    latitude: 19.1059,
    longitude: 72.8387,
    amenityNames: [
      "High-Speed Wi-Fi",
      "Air Conditioning",
      "24/7 Security & CCTV",
      "Biometric Access",
      "Gym & Fitness Zone",
      "Common Lounge",
    ],
    occupancyNames: ["Single", "Twin Sharing", "Triple Sharing"],
    roomNames: ["AC Room", "Attached Washroom", "Deluxe Room"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "24/7 Warden Support",
    ],
    institutes: [
      { name: "NMIMS Mumbai", distance: "550 m" },
      { name: "Mithibai College", distance: "600 m" },
      { name: "UPG College", distance: "650 m" },
    ],
    rating: { star: 4.8, userCount: 64 },
    description:
      "<p>The Hive Bayside offers thoughtfully designed student rooms in the heart of Vile Parle West. Walk to class in under ten minutes while enjoying chef-prepared meals, high-speed Wi-Fi, daily housekeeping, and vibrant community hangouts.</p>",
    faqs: [
      {
        question: "Are meals included in the monthly rent?",
        answer:
          "Yes, three nutritious freshly prepared meals are included daily in the common dining lounge.",
      },
      {
        question: "How far is NMIMS Mumbai from The Hive Bayside?",
        answer: "NMIMS Mumbai is roughly a 550-meter walk from the residence.",
      },
    ],
    metadata: {
      title: "The Hive Bayside | Girls Hostel in Vile Parle West, Mumbai",
      description:
        "Modern student accommodation near NMIMS and Mithibai College with meals, Wi-Fi, housekeeping, and 24/7 security.",
      keywords: ["girls hostel mumbai", "vile parle hostel", "nmims hostel"],
    },
  },
  {
    title: "The Hive Andheri Hub",
    subtitle: "Modern boys residences near Andheri West metro & campuses",
    tenantType: "boys",
    isActive: true,
    frontImagePath: "/Images/image-05.jpg",
    galleryImagePaths: [
      "/Images/image-06.png",
      "/Images/image-07.jpg",
      "/Images/image-10.jpg",
    ],
    rentAmount: 21000,
    rentFrequencyName: "Monthly",
    citySlug: "mumbai",
    localityNames: ["Andheri West", "Santacruz West"],
    address: "Plot 28, Veera Desai Road, Andheri West, Mumbai, Maharashtra 400053",
    latitude: 19.1294,
    longitude: 72.8332,
    amenityNames: [
      "High-Speed Wi-Fi",
      "Air Conditioning",
      "24/7 Security & CCTV",
      "Power Backup",
      "Gaming Zone",
      "Terrace Lounge",
    ],
    occupancyNames: ["Twin Sharing", "Triple Sharing"],
    roomNames: ["AC Room", "Standard Room", "Balcony Room"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "Maintenance Support",
    ],
    institutes: [
      { name: "DJ Sanghvi College of Engineering", distance: "1.4 km" },
      { name: "NMIMS Mumbai", distance: "1.6 km" },
    ],
    rating: { star: 4.7, userCount: 52 },
    description:
      "<p>Built for students who want convenience and community, The Hive Andheri Hub pairs quiet study corners with an active rooftop lounge, foosball &amp; gaming zone, and seamless metro connectivity.</p>",
    faqs: [
      {
        question: "Is laundry included?",
        answer: "Yes, regular laundry pickup and drop is included in your plan.",
      },
    ],
    metadata: {
      title: "The Hive Andheri Hub | Boys Hostel in Andheri West, Mumbai",
      description:
        "All-inclusive boys student living in Andheri West with AC rooms, meals, Wi-Fi, and rooftop lounge.",
      keywords: ["boys hostel andheri west", "student pg mumbai"],
    },
  },
  {
    title: "The Hive Skyee",
    subtitle: "Co-ed student living designed for Noida university campuses",
    tenantType: "co-ed",
    isActive: true,
    frontImagePath: "/Images/image-02.jpg",
    galleryImagePaths: [
      "/Images/image-03.jpg",
      "/Images/image-04.png",
      "/Images/image-05.jpg",
    ],
    rentAmount: 16500,
    rentFrequencyName: "Monthly",
    citySlug: "noida",
    localityNames: ["Sector 62", "Sector 125"],
    address: "B-42, Institutional Area, Sector 62, Noida, Uttar Pradesh 201309",
    latitude: 28.6279,
    longitude: 77.3649,
    amenityNames: [
      "High-Speed Wi-Fi",
      "Air Conditioning",
      "Biometric Access",
      "Study Room",
      "Gym & Fitness Zone",
      "Lift / Elevator",
    ],
    occupancyNames: ["Single", "Twin Sharing"],
    roomNames: ["AC Room", "Deluxe Room", "Attached Washroom"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "Doctor on Call",
    ],
    institutes: [
      { name: "Jaypee Institute of Information Technology", distance: "450 m" },
      { name: "Amity University Noida", distance: "6.5 km" },
    ],
    rating: { star: 4.8, userCount: 41 },
    description:
      "<p>The Hive Skyee in Sector 62, Noida brings together private study-ready rooms, an in-house gym, and community events tailored for engineering and management students.</p>",
    faqs: [
      {
        question: "Do rooms have attached washrooms?",
        answer: "Yes, all deluxe and standard twin rooms come with attached washrooms.",
      },
    ],
    metadata: {
      title: "The Hive Skyee | Student Hostel in Sector 62, Noida",
      description:
        "Fully furnished student living near JIIT and Amity University Noida.",
      keywords: ["hostel sector 62 noida", "student living noida"],
    },
  },
  {
    title: "The Hive Navrang",
    subtitle: "Bright student accommodation in Navrangpura, Ahmedabad",
    tenantType: "girls",
    isActive: true,
    frontImagePath: "/Images/image-07.jpg",
    galleryImagePaths: [
      "/Images/image-01.jpg",
      "/Images/image-06.png",
      "/Images/image-10.jpg",
    ],
    rentAmount: 14500,
    rentFrequencyName: "Monthly",
    citySlug: "ahmedabad",
    localityNames: ["Navrangpura", "Vastrapur"],
    address: "19, University Road, Navrangpura, Ahmedabad, Gujarat 380009",
    latitude: 23.0372,
    longitude: 72.5499,
    amenityNames: [
      "High-Speed Wi-Fi",
      "Air Conditioning",
      "24/7 Security & CCTV",
      "Study Room",
      "Common Lounge",
    ],
    occupancyNames: ["Twin Sharing", "Triple Sharing"],
    roomNames: ["AC Room", "Attached Washroom"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "24/7 Warden Support",
    ],
    institutes: [
      { name: "Ahmedabad University", distance: "400 m" },
      { name: "CEPT University", distance: "750 m" },
      { name: "Nirma University" },
    ],
    rating: { star: 4.6, userCount: 33 },
    description:
      "<p>Located steps from Ahmedabad University and CEPT, The Hive Navrang offers calm, sunlit student rooms with nutritious vegetarian meals and round-the-clock support.</p>",
    faqs: [
      {
        question: "Is vegetarian food available?",
        answer: "Yes, all meals served at The Hive Navrang are freshly prepared pure-vegetarian options.",
      },
    ],
  },
  {
    title: "The Hive Viman",
    subtitle: "Vibrant student residences in Viman Nagar, Pune",
    tenantType: "co-ed",
    isActive: true,
    frontImagePath: "/Images/image-10.jpg",
    galleryImagePaths: [
      "/Images/image-02.jpg",
      "/Images/image-05.jpg",
      "/Images/image-07.jpg",
    ],
    rentAmount: 17500,
    rentFrequencyName: "Monthly",
    citySlug: "pune",
    localityNames: ["Viman Nagar"],
    address: "Lane 4, Clover Park, Viman Nagar, Pune, Maharashtra 411014",
    latitude: 18.5679,
    longitude: 73.9143,
    amenityNames: [
      "High-Speed Wi-Fi",
      "Air Conditioning",
      "Power Backup",
      "Terrace Lounge",
      "Parking",
    ],
    occupancyNames: ["Single", "Twin Sharing"],
    roomNames: ["AC Room", "Balcony Room", "Deluxe Room"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "Pest Control",
    ],
    institutes: [
      { name: "Symbiosis International University", distance: "500 m" },
    ],
    rating: { star: 4.9, userCount: 28 },
    description:
      "<p>Just a short walk from Symbiosis Viman Nagar, The Hive Viman delivers boutique student living with balcony rooms, curated weekend mixers, and zero brokerage.</p>",
    faqs: [
      {
        question: "Is two-wheeler parking available?",
        answer: "Yes, dedicated covered parking is available for residents.",
      },
    ],
  },
  {
    title: "The Hive Koramangala",
    subtitle: "All-inclusive boys hostel near Christ University, Jalandhar",
    tenantType: "boys",
    isActive: true,
    frontImagePath: "/Images/image-06.png",
    galleryImagePaths: [
      "/Images/image-01.jpg",
      "/Images/image-03.jpg",
      "/Images/image-05.jpg",
    ],
    rentAmount: 18500,
    rentFrequencyName: "Monthly",
    citySlug: "jalandhar",
    localityNames: ["Koramangala", "Indiranagar"],
    address: "5th Block, 1st Cross, Koramangala, Jalandhar, Karnataka 560095",
    latitude: 12.9352,
    longitude: 77.6245,
    amenityNames: [
      "High-Speed Wi-Fi",
      "24/7 Security & CCTV",
      "Power Backup",
      "Gym & Fitness Zone",
      "Gaming Zone",
    ],
    occupancyNames: ["Twin Sharing", "Four Sharing"],
    roomNames: ["Standard Room", "Non-AC Room", "Attached Washroom"],
    serviceNames: [
      "Daily Housekeeping",
      "Laundry Service",
      "Nutritious Meals (3 Times)",
      "Maintenance Support",
    ],
    institutes: [
      { name: "Christ University", distance: "900 m" },
      { name: "Jain University", distance: "2.4 km" },
    ],
    rating: { star: 4.7, userCount: 39 },
    description:
      "<p>Set in leafy 5th Block Koramangala, The Hive gives students an effortless home base with high-speed Wi-Fi, gaming zones, and quick access to cafes and campuses.</p>",
    faqs: [
      {
        question: "What is the lock-in period?",
        answer: "Standard academic stay plans follow the 11-month student cycle.",
      },
    ],
  },
];

function resolveIdsByNames(
  docs: Array<{ _id: mongoose.Types.ObjectId; name: string }>,
  preferredNames: string[]
): mongoose.Types.ObjectId[] {
  const byLowerName = new Map(
    docs.map((d) => [d.name.trim().toLowerCase(), d._id])
  );
  const matched = preferredNames
    .map((name) => byLowerName.get(name.trim().toLowerCase()))
    .filter((id): id is mongoose.Types.ObjectId => Boolean(id));

  if (matched.length > 0) return matched;
  return docs.slice(0, 2).map((d) => d._id);
}

export async function seedHostels(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  const [
    allAmenities,
    allOccupancies,
    allRooms,
    allServices,
    allRentFrequencies,
  ] = await Promise.all([
    Amenity.find({ isActive: true }).select("_id name").lean(),
    Occupancy.find({ isActive: true }).select("_id name").lean(),
    Room.find({ isActive: true }).select("_id name").lean(),
    Service.find({ isActive: true }).select("_id name").lean(),
    RentFrequency.find({ isActive: true }).select("_id name").lean(),
  ]);

  if (allRentFrequencies.length === 0) {
    throw new Error(
      "No active RentFrequency records found. Run seed:rent-frequencies before seed:hostels."
    );
  }

  for (const item of HOSTELS_SEED_DATA) {
    const title = item.title.trim();
    const existing = await Hostel.findOne({ title })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const cityDoc = await City.findOne({
      slug: item.citySlug.trim().toLowerCase(),
    })
      .select("_id")
      .lean();

    if (!cityDoc) {
      throw new Error(
        `City with slug "${item.citySlug}" not found. Run seed:cities before seed:hostels.`
      );
    }

    const cityLocalities = await Locality.find({ city: cityDoc._id })
      .select("_id name")
      .lean();
    const localityIds = resolveIdsByNames(
      cityLocalities,
      item.localityNames
    );
    if (localityIds.length === 0) {
      throw new Error(
        `No localities found for city "${item.citySlug}". Run seed:localities before seed:hostels.`
      );
    }

    const cityInstitutes = await Institute.find({ city: cityDoc._id })
      .select("_id name")
      .lean();
    const instByLowerName = new Map(
      cityInstitutes.map((inst) => [inst.name.trim().toLowerCase(), inst._id])
    );
    const instituteEntries = item.institutes
      .map((entry) => {
        const instId = instByLowerName.get(entry.name.trim().toLowerCase());
        if (!instId) return null;
        return {
          institute: instId,
          ...(entry.distance ? { distance: entry.distance } : {}),
        };
      })
      .filter(
        (
          entry
        ): entry is {
          institute: (typeof cityInstitutes)[number]["_id"];
          distance?: string;
        } => Boolean(entry)
      );

    const rentFreq =
      allRentFrequencies.find(
        (rf) =>
          rf.name.trim().toLowerCase() ===
          item.rentFrequencyName.trim().toLowerCase()
      ) || allRentFrequencies[0];

    const amenityIds = resolveIdsByNames(allAmenities, item.amenityNames);
    const occupancyIds = resolveIdsByNames(allOccupancies, item.occupancyNames);
    const roomIds = resolveIdsByNames(allRooms, item.roomNames);
    const serviceIds = resolveIdsByNames(allServices, item.serviceNames);

    const frontImage = buildOptionalImage(item.frontImagePath);
    const galleryImages = item.galleryImagePaths
      .map((p) => buildOptionalImage(p))
      .filter((img): img is NonNullable<typeof img> => Boolean(img));

    const slug = await generateUniqueSlug(Hostel, title);

    await Hostel.create({
      title,
      slug,
      subtitle: item.subtitle.trim(),
      tenantType: item.tenantType,
      isActive: item.isActive ?? true,
      frontImage,
      galleryImages,
      rent: {
        amount: item.rentAmount,
        frequency: rentFreq._id,
      },
      amenities: amenityIds,
      occupancy: occupancyIds,
      room: roomIds,
      services: serviceIds,
      institute: instituteEntries,
      rating: item.rating,
      description: item.description,
      location: {
        city: cityDoc._id,
        locality: localityIds,
        address: item.address.trim(),
        ...(item.latitude !== undefined && item.longitude !== undefined
          ? { latitude: item.latitude, longitude: item.longitude }
          : {}),
      },
      faqs: item.faqs,
      ...(item.metadata ? { metadata: item.metadata } : {}),
    });

    inserted += 1;
  }

  return {
    module: "Hostels",
    inserted,
    skipped,
    total: HOSTELS_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Hostels", seedHostels);
}
