import type { Metadata } from "next";
import HiveConnectHero from "@/components/hive-connect/HiveConnectHero";
import WhatToExpect from "@/components/hive-connect/WhatToExpect";
import PastHighlights from "@/components/hive-connect/PastHighlights";
import LifeAtHiveGallery from "@/components/hive-connect/LifeAtHiveGallery";

export const metadata: Metadata = {
    title: "Hive Connect | The Hive",
    description:
        "Mentors, events, and workshops — Hive Connect's flagship development program for residents.",
};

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