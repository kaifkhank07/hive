import ContactHeroSection from "@/components/contact/ContactHeroSection";
import HeadOfficeSection from "@/components/contact/HeadOfficeSection";

export default function ContactPage() {
    return (
        <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
            <ContactHeroSection />
            <HeadOfficeSection />
        </main>
    );
}
