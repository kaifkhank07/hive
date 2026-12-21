import ReferHero from "@/components/refer/ReferHero";
import ReferralRules from "@/components/refer/ReferralRules";
import ReferSteps from "@/components/refer/ReferSteps";

export default function ReferAndEarnPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <ReferHero />
      <ReferSteps />
      <ReferralRules />
    </main>
  );
}
