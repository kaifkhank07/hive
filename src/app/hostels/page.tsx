import GeneralCta from "@/components/utils/GeneralCta";
import HostelsCatalog from "@/components/hostels/HostelsCatalog";

export default function HostelsPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <HostelsCatalog />
            <GeneralCta
                text="See your room before you book it."
                description="Schedule a visit or get a callback — the team replies the same day."
                buttons={[
                    { type: "link", label: "Schedule a visit", href: "#" },
                    // { type: "button", label: "Partner with us", onClick: handleOpenModal },
                    { type: "link", label: "Call 82384 82384", href: "#" },
                ]}
            />
        </main>
    );
}