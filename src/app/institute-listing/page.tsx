import InstitutesDirectory from "@/components/institutes/InstitutesDirectory";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";

export default function InstitutesPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <InstitutesDirectory />
            <GeneralCta
                text="Don’t see your college?"
                description="Tell us where you’re studying — we’ll find the nearest Hive or a trusted stay."
                buttons={[
                    { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
                    { type: "link", label: `Call ${info_data.mobile}`, href: `tel:${info_data.mobile}` },
                ]}
            />
        </main>
    );
}
