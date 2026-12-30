import { generateSEO } from "@/lib/seo";
import RefundContent from "@/components/refunds/RefundContent";

export const metadata = generateSEO({
  title: "Refund Policy",
  description:
    "Booking cancellation and refund policies for Hive advance payments, token amounts, and lock-in periods.",
  path: "/refund",
});

export default function RefundsPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <RefundContent />
    </main>
  );
}
