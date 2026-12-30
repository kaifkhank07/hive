import { generateSEO } from "@/lib/seo";
import AsSeenIn from "@/components/home/AsSeenIn";
import BookVisitCta from "@/components/home/BookVisitCta";
import DayInLife from "@/components/home/DayInLife";
import FeaturedHostels from "@/components/home/FeaturedHostels";
import FeatureMarquee from "@/components/home/FeatureMarquee";
import FindNearCollege from "@/components/home/FindNearCollege";
import Hero from "@/components/home/Hero";
import HiveAppSection from "@/components/home/HiveAppSection";
import OneRent from "@/components/home/OneRent";
import PickYourCity from "@/components/home/PickYourCity";
import StriveTribeThrive from "@/components/home/StriveTribeThrive";
import TribeSpoken from "@/components/home/TribeSpoken";

export const metadata = generateSEO({
  path: "/",
});

export default function Home() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <Hero />
      <FeatureMarquee />
      <DayInLife />
      <PickYourCity />
      <FeaturedHostels />
      <FindNearCollege />
      <OneRent />
      <StriveTribeThrive />
      <HiveAppSection />
      <TribeSpoken />
      <AsSeenIn />
      <BookVisitCta />
    </main>
  );
}
