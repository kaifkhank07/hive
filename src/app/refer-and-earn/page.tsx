import { generateSEO } from "@/lib/seo";
import ReferHero from "@/components/refer/ReferHero";
import ReferralRules from "@/components/refer/ReferralRules";
import ReferSteps from "@/components/refer/ReferSteps";

export const metadata = generateSEO({
  title: "Refer & Earn",
  description:
    "Refer a friend to Hive and earn vouchers worth up to ₹1,000 each once their hostel booking is verified.",
  path: "/refer-and-earn",
});

export default function ReferAndEarnPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <ReferHero />
      <ReferSteps />
      <ReferralRules />
    </main>
  );
}
