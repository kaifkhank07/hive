import InstitutesDirectory from "@/components/institutes/InstitutesDirectory";
import GeneralCta from "@/components/utils/GeneralCta";

export default function InstitutesPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <InstitutesDirectory />
            <GeneralCta
                text="Don’t see your college?"
                description="Tell us where you’re studying — we’ll find the nearest Hive or a trusted stay."
                buttons={[
                    { type: "link", label: "Schedule a visit", href: "#" },
                    { type: "link", label: "Call 82384 82384", href: "#" },
                ]}
            />
        </main>
    );
}
