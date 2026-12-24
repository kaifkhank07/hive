import type { Metadata } from "next";
import RefundContent from "@/components/refunds/RefundContent";

export const metadata: Metadata = {
  title: "Refund Policy | The Hive",
  description:
    "Booking cancellation and refund policies for Hive Hostels advance payments, token amounts, and lock-in periods.",
};

export default function RefundsPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <RefundContent />
    </main>
  );
}
