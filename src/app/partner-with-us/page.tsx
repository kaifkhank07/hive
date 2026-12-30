import { generateSEO } from "@/lib/seo";
import HowItWorks from "@/components/partner/HowItWorks";
import PartnerWithUs from "@/components/partner/PartnerWithUs";

export const metadata = generateSEO({
  title: "Partner With Us",
  description:
    "Partner with Hive as a university, property landlord, or service vendor to build and operate modern student residences.",
  path: "/partner-with-us",
});

export default function PartnerPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <PartnerWithUs />
      <HowItWorks />
    </main>
  );
}
