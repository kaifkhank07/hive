import { generateSEO } from "@/lib/seo";
import HiveConnectHero from "@/components/hive-connect/HiveConnectHero";
import WhatToExpect from "@/components/hive-connect/WhatToExpect";
import PastHighlights from "@/components/hive-connect/PastHighlights";
import LifeAtHiveGallery from "@/components/hive-connect/LifeAtHiveGallery";

export const metadata = generateSEO({
    title: "Hive Connect",
    description:
        "Mentors, events, and workshops — Hive Connect's flagship development program for residents.",
    path: "/hive-connect",
});

export default function HiveConnect() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <HiveConnectHero />
            <WhatToExpect />
            <PastHighlights />
            <LifeAtHiveGallery />
        </main>
    );
}