import type { Metadata } from "next";
import TermsContent from "@/components/terms/TermsContent";

export const metadata: Metadata = {
    title: "Terms & Conditions | The Hive",
    description:
        "Standard Terms and Conditions for residential accommodation services provided by COLSTAY PVT LTD.",
};


export default function TermsPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <TermsContent />
        </main>
    )
}