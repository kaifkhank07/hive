export const SEO_CONFIG = {
  siteName: "Hive",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.thehivehostels.com"
  ).replace(/\/+$/, ""),
  defaultTitle: "Hive | Student Living & Managed Hostels in India",
  titleTemplate: "%s | Hive",
  defaultDescription:
    "Modern, fully furnished student residences and managed hostels across India with daily meals, high-speed Wi-Fi, housekeeping, 24/7 security, and vibrant student communities.",
  defaultImage: "/Images/favicon.png",
} as const;
