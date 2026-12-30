import { generateSEO } from "@/lib/seo";
import ContactHeroSection from "@/components/contact/ContactHeroSection";
import HeadOfficeSection from "@/components/contact/HeadOfficeSection";

export const metadata = generateSEO({
  title: "Contact Us",
  description:
    "Schedule a hostel visit, call or WhatsApp our admissions team, or send an enquiry to Hive.",
  path: "/contact-us",
});

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <ContactHeroSection />
      <HeadOfficeSection />
    </main>
  );
}
