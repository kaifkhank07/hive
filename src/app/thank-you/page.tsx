import type { Metadata } from "next";
import ThankYouContent from "@/components/thank-you/ThankYouContent";

export const metadata: Metadata = {
    title: "Thank You | Hive Hostels",
    description:
        "Thank you for contacting Hive Hostels. Our team has received your request and will get in touch shortly.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function ThankYouPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <ThankYouContent />
        </main>
    );
}