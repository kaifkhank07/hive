import type { Metadata } from "next";
import CareerHero from "@/components/career/CareerHero";
import WhyTheHive from "@/components/career/WhyTheHive";
import OpenTeamsSection from "@/components/career/OpenTeamsSection";

export const metadata: Metadata = {
  title: "Careers | The Hive",
  description:
    "Join India's coolest emerging student living tribe. Explore open teams and apply in a minute at The Hive.",
};

export default function CareerPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <CareerHero />
      <WhyTheHive />
      <OpenTeamsSection />
    </main>
  );
}