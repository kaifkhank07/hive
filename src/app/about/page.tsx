import AboutHero from "@/components/about/AboutHero";
import AboutStats from "@/components/about/AboutStats";
import ColstayFamily from "@/components/about/ColstayFamily";
import HowHiveGrew from "@/components/about/HowHiveGrew";
import WhatWeBelieve from "@/components/about/WhatWeBelieve";
import GeneralCta from "@/components/utils/GeneralCta";

export default function AboutPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <AboutHero />
            <AboutStats />
            <WhatWeBelieve />
            <HowHiveGrew />
            <ColstayFamily />
            <GeneralCta
                text="Want to build the hive with us?"
                buttons={[
                    { type: "link", label: "See open roles", href: "/careers" },
                    { type: "link", label: "Partner with us", href: "#" },
                ]}
            />
        </main>
    );
}
