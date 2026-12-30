import { generateSEO } from "@/lib/seo";
import TermsContent from "@/components/terms/TermsContent";

export const metadata = generateSEO({
    title: "Terms & Conditions",
    description:
        "Standard Terms and Conditions for residential accommodation services provided by COLSTAY PVT LTD.",
    path: "/terms-and-condition",
});

export default function TermsPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <TermsContent />
        </main>
    )
}