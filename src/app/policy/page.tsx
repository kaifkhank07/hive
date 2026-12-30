import { generateSEO } from "@/lib/seo";
import PrivacyContent from "@/components/privacy/PrivacyContent";

export const metadata = generateSEO({
  title: "Privacy Policy",
  description:
    "Privacy Policy for COLSTAY PVT LTD / AHPL covering personally identifiable information collected on www.thehivehostels.com.",
  path: "/policy",
});

export default function PrivacyPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <PrivacyContent />
    </main>
  );
}
