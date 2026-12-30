import { generateSEO } from "@/lib/seo";
import ThankYouContent from "@/components/thank-you/ThankYouContent";

export const metadata = generateSEO({
  title: "Thank You",
  description:
    "Thank you for contacting Hive. Our team has received your request and will get in touch shortly.",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <ThankYouContent />
    </main>
  );
}