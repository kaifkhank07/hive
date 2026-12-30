import { Suspense } from "react";
import { generateSEO } from "@/lib/seo";
import GeneralCta from "@/components/utils/GeneralCta";
import HostelsCatalog from "@/components/hostels/HostelsCatalog";
import { info_data } from "@/data/info";

export const metadata = generateSEO({
    title: "Student Hostels & Residences",
    description:
        "Browse verified boys, girls, and co-ed student hostels across Mumbai, Pune, Ahmedabad, Noida, and Jalandhar with all-inclusive rent.",
    path: "/hostel-listing",
});

export default function HostelsPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <Suspense fallback={null}>
                <HostelsCatalog />
            </Suspense>
            <GeneralCta
                text="See your room before you book it."
                description="Schedule a visit or get a callback — the team replies the same day."
                buttons={[
                    { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
                    { type: "link", label: `Call ${info_data.mobile}`, href: `tel:${info_data.mobile}` },
                ]}
            />
        </main>
    );
}