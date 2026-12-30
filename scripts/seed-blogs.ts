import { Blog } from "../src/models/blog.model";
import { generateUniqueSlug } from "../src/lib/slug";
import { BLOG_CATEGORIES, type BlogCategory } from "../src/types/blog.types";
import type { ISeoMetadata } from "../src/types/general.types";
import {
  buildOptionalImage,
  isDirectExecution,
  runStandaloneSeed,
  type SeedResult,
} from "./_seed-utils";

interface BlogSeedItem {
  title: string;
  subtitle: string;
  imagePath: string;
  category: BlogCategory;
  readDuration: number;
  isActive?: boolean;
  description: string;
  metadata?: ISeoMetadata;
}

const BLOGS_SEED_DATA: BlogSeedItem[] = [
  {
    title: "The Complete Vile Parle & Andheri Student Survival Guide",
    subtitle:
      "From quick metro hops and late-night study cafes to budget eats near NMIMS and Mithibai.",
    imagePath: "/Images/image-01.jpg",
    category: "city guides",
    readDuration: 6,
    isActive: true,
    description:
      "<p>Moving to Mumbai for college is exciting, but figuring out where to eat, study, and commute during your first month can feel overwhelming. Vile Parle West and Andheri West sit right at the centre of the city's busiest student belt.</p><h2>Getting Around Effortlessly</h2><p>With the Western Line suburban railway and Mumbai Metro Line 1 and Line 2A nearby, getting from your residence to campus or Bandra takes minutes rather than hours. Keep a smart card handy to skip peak-hour ticket queues.</p><h2>Best Study &amp; Hangout Spots</h2><ul><li>Quiet coffee corners around Juhu Tara Road for group project sprints</li><li>Budget-friendly South Indian tiffin joints along Dadabhai Road</li><li>Evening walks near Juhu Beach to unwind after lectures</li></ul><p>When your hostel is within walking distance of your college gates, you save nearly two hours every day — time better spent on internships, clubs, and rest.</p>",
    metadata: {
      title: "Vile Parle & Andheri Student Survival Guide | Hive Hostels",
      description:
        "Everything students near NMIMS, Mithibai, and DJ Sanghvi need to know about commuting, cafes, and neighbourhood life in Mumbai.",
      keywords: [
        "vile parle student guide",
        "nmims student life",
        "mumbai student hostel",
      ],
    },
  },
  {
    title: "How to Make Your Hostel Room Feel Like Home in 48 Hours",
    subtitle:
      "Simple lighting, smart storage, and personal touches that transform a new dorm into your comfort zone.",
    imagePath: "/Images/image-02.jpg",
    category: "student life",
    readDuration: 5,
    isActive: true,
    description:
      "<p>Stepping into a fresh hostel room with two suitcases can feel stark at first. A few thoughtful upgrades during your first weekend make all the difference between a temporary stay and a space you genuinely look forward to returning to.</p><h2>Start With Warm Lighting</h2><p>Overhead tube lights are great for cleaning, not for winding down. Adding a compact warm desk lamp or subtle fairy lights instantly softens the room for late-night reading.</p><h2>Keep Clutter Off Your Desk</h2><ul><li>Use stackable fabric bins inside wardrobe shelves for accessories</li><li>Keep a dedicated cable pouch by your bedside socket</li><li>Pin a small corkboard or wall grid for timetables and polaroids</li></ul><p>At Hive Hostels, rooms already come with ergonomic study desks, generous wardrobes, and daily housekeeping — so you only need to bring the personal touches that make it yours.</p>",
    metadata: {
      title: "Make Your Hostel Room Feel Like Home | Hive Hostels",
      description:
        "Easy, budget-friendly ways to personalise and organise your student hostel room in your very first weekend.",
      keywords: [
        "hostel room decor",
        "student room organisation",
        "hive student life",
      ],
    },
  },
  {
    title: "Packing Checklist for Your First Year Moving Out for College",
    subtitle:
      "Everything you actually need to pack — and the bulky items you can safely leave behind.",
    imagePath: "/Images/image-03.jpg",
    category: "essential tips",
    readDuration: 7,
    isActive: true,
    description:
      "<p>Overpacking is a rite of passage for every first-year student. Before you zip up three oversized bags, separate daily essentials from things you can pick up locally once you settle in.</p><h2>Documents &amp; Daily Tech</h2><ul><li>College admission letters, ID proofs, and two passport-sized photos</li><li>Extension board with surge protection and spare charging cables</li><li>A reliable backpack with a padded laptop sleeve</li></ul><h2>What You Can Skip at Managed Hostels</h2><p>If you are moving into a full-service student residence like Hive, skip bringing heavy bedding sets, irons, kettles, or cleaning supplies. High-speed Wi-Fi, laundry, housekeeping, and meals are already taken care of.</p><p>Pack light, keep seasonal layers accessible, and leave room in your luggage for everything you will collect across the semester.</p>",
    metadata: {
      title: "College Hostel Packing Checklist | Hive Hostels",
      description:
        "A practical packing checklist for Indian college students moving into a hostel for the first time.",
      keywords: [
        "college packing checklist",
        "first year hostel essentials",
        "moving out for college",
      ],
    },
  },
  {
    title: "PG vs. Managed Student Hostel: What Actually Works Better?",
    subtitle:
      "Comparing hidden costs, safety, food quality, and community before you sign a lease.",
    imagePath: "/Images/image-05.jpg",
    category: "hostel guides",
    readDuration: 6,
    isActive: true,
    description:
      "<p>When searching for student accommodation near campus, most students weigh local paying guest (PG) rooms against managed student hostels. While a PG might look cheaper on paper, hidden add-ons quickly change the math.</p><h2>Look Beyond the Base Rent</h2><p>Many standalone flats and PGs charge extra for electricity, Wi-Fi, RO water, housekeeping, and broker fees. A transparent all-inclusive rent structure lets you budget your month without surprise bills.</p><h2>Safety &amp; Everyday Support</h2><ul><li>24/7 CCTV surveillance and biometric entry</li><li>On-site warden and maintenance teams for quick fixes</li><li>Structured, hygienic dining instead of unreliable tiffin services</li></ul><p>Most importantly, living with peers from nearby colleges turns an ordinary academic year into a lifelong network.</p>",
    metadata: {
      title: "PG vs Managed Student Hostel Comparison | Hive Hostels",
      description:
        "An honest breakdown of costs, amenities, safety, and community between traditional PGs and managed student hostels.",
      keywords: [
        "pg vs hostel",
        "student accommodation india",
        "managed student hostel",
      ],
    },
  },
  {
    title: "Balancing Classes, Internships, and Downtime Without Burning Out",
    subtitle:
      "Practical weekly routines used by students who juggle early lectures and evening deadlines.",
    imagePath: "/Images/image-07.jpg",
    category: "lifestyle",
    readDuration: 5,
    isActive: true,
    description:
      "<p>College schedules rarely follow a neat nine-to-five rhythm. Between morning attendance, society meetings, and remote internships, burnout sneaks up fast when every hour blends into the next.</p><h2>Time-Block Your Non-Negotiables</h2><p>Instead of writing endless to-do lists, assign fixed windows for deep study, fitness, and rest. Even 30 minutes in the residence gym or an evening walk clears mental fog far better than scrolling in bed.</p><h2>Protect Your Sleep &amp; Nutrition</h2><ul><li>Avoid skipping breakfast before 8 AM lectures</li><li>Keep heavy screens off at least 30 minutes before sleep</li><li>Use shared lounges for group work so your bed stays strictly for rest</li></ul><p>Consistency beats intensity — small daily habits keep your energy steady through mid-sems and placements alike.</p>",
    metadata: {
      title: "Student Time Management & Lifestyle Tips | Hive Hostels",
      description:
        "How college students can balance lectures, internships, fitness, and rest without burning out.",
      keywords: [
        "student lifestyle",
        "college routine",
        "avoid student burnout",
      ],
    },
  },
  {
    title: "Inside Hive Connect: Turning Hallway Hellos Into Real Mentorship",
    subtitle:
      "How founders, alumni, and batchmates come together inside our common lounges.",
    imagePath: "/Images/image-10.jpg",
    category: "community",
    readDuration: 4,
    isActive: true,
    description:
      "<p>The best part of hostel life rarely happens inside your own room — it happens in the common lounge over evening chai, during weekend acoustic nights, or after a candid founder Q&amp;A.</p><h2>Learning Beyond the Syllabus</h2><p>Through Hive Connect, residents get direct access to industry practitioners, startup founders, and senior alumni who share real stories about internships, portfolios, and career pivots.</p><h2>Built Around Shared Experiences</h2><ul><li>Monthly entrepreneurship and skill-building workshops</li><li>Festive celebrations and live music evenings</li><li>Peer study circles across engineering, design, and management</li></ul><p>When you live with ambitious, curious peers, every conversation sparks a new opportunity.</p>",
    metadata: {
      title: "Inside Hive Connect Community | Hive Hostels",
      description:
        "Discover how Hive Connect brings mentorship, workshops, and vibrant community events right to your student residence.",
      keywords: [
        "hive connect",
        "student community events",
        "college hostel community",
      ],
    },
  },
  {
    title: "Exploring Koregaon Park & Viman Nagar: A Student's Pune Handbook",
    subtitle:
      "Top affordable cafes, cycling routes, and weekend spots around Symbiosis and Pune campuses.",
    imagePath: "/Images/image-11.jpg",
    category: "city guides",
    readDuration: 6,
    isActive: true,
    description:
      "<p>Pune has long been India's favourite student city, blending leafy neighbourhoods with a buzzing campus culture. Whether you study in Viman Nagar or commute toward Koregaon Park, both areas offer plenty to explore on a student budget.</p><h2>Weekend &amp; After-Class Favourites</h2><ul><li>Tree-lined lanes in Koregaon Park for morning runs and brunch</li><li>Co-working friendly cafes in Viman Nagar with fast Wi-Fi</li><li>Quick weekend getaways toward Lonavala and Sinhagad Fort</li></ul><p>Choosing a well-connected residence in Viman Nagar keeps your daily college commute short while keeping the best of Pune within easy reach.</p>",
    metadata: {
      title: "Pune Student Guide: Koregaon Park & Viman Nagar | Hive Hostels",
      description:
        "A curated student handbook for cafes, commutes, and weekend hangouts in Pune's Viman Nagar and Koregaon Park.",
      keywords: [
        "pune student guide",
        "viman nagar hostels",
        "symbiosis student life",
      ],
    },
  },
  {
    title: "7 Questions Parents and Students Should Ask During a Hostel Visit",
    subtitle:
      "What to inspect in person — from water pressure and Wi-Fi speed to warden availability.",
    imagePath: "/Images/image-14.jpg",
    category: "hostel guides",
    readDuration: 5,
    isActive: true,
    description:
      "<p>Photos online only tell half the story. Scheduling an in-person or guided video tour before booking your bed gives both students and parents complete peace of mind.</p><h2>Checklist for Your Walkthrough</h2><ul><li>Test mobile network and Wi-Fi coverage inside the actual room</li><li>Inspect washroom ventilation, water heating, and housekeeping standards</li><li>Ask about visitor policies, biometric entry, and 24/7 security staff</li><li>Check meal timings and sample the weekly menu</li></ul><p>At Hive Hostels, we encourage families to walk through the rooms, dining lounge, and common areas before making a decision.</p>",
    metadata: {
      title: "7 Questions to Ask During a Hostel Visit | Hive Hostels",
      description:
        "Essential questions for students and parents to ask when touring a student hostel or co-living residence.",
      keywords: [
        "hostel visit checklist",
        "questions to ask hostel",
        "safe student hostel",
      ],
    },
  },
];

export async function seedBlogs(): Promise<SeedResult> {
  let inserted = 0;
  let skipped = 0;

  for (const item of BLOGS_SEED_DATA) {
    const title = item.title.trim();
    const category = item.category.trim().toLowerCase() as BlogCategory;

    if (!BLOG_CATEGORIES.includes(category)) {
      throw new Error(
        `Invalid blog category "${item.category}" for "${title}". Allowed: ${BLOG_CATEGORIES.join(", ")}`
      );
    }

    const existing = await Blog.findOne({ title })
      .collation({ locale: "en", strength: 2 })
      .select("_id")
      .lean();

    if (existing) {
      skipped += 1;
      continue;
    }

    const image = buildOptionalImage(item.imagePath);
    if (!image) {
      throw new Error(`Blog primary image path is required for "${title}".`);
    }

    const slug = await generateUniqueSlug(Blog, title);

    await Blog.create({
      title,
      slug,
      subtitle: item.subtitle.trim(),
      image,
      category,
      readDuration: item.readDuration,
      isActive: item.isActive ?? true,
      description: item.description.trim(),
      ...(item.metadata ? { metadata: item.metadata } : {}),
    });

    inserted += 1;
  }

  return {
    module: "Blogs",
    inserted,
    skipped,
    total: BLOGS_SEED_DATA.length,
  };
}

if (isDirectExecution(import.meta.url)) {
  void runStandaloneSeed("Blogs", seedBlogs);
}
