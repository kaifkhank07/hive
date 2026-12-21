"use client";

import { useState } from "react";
import Heading from "../utils/Heading";

const rules = [
  {
    question: "Who can refer?",
    answer:
      "Anyone! Current Hive residents, alumni, parents or friends can generate a referral code and share it.",
  },
  {
    question: "When do I get my voucher?",
    answer:
      "Vouchers are issued within 7 working days after your friend completes their booking and moves in.",
  },
  {
    question: "Is there a limit on referrals?",
    answer:
      "No limit — refer as many friends as you like across any Hive Hostels city and earn on every verified booking.",
  },
  {
    question: "Where can I use the voucher?",
    answer:
      "You can redeem your voucher directly toward rent, add-ons, or partner rewards inside the Hive Hostels app.",
  },
];

export default function ReferralRules() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
        <Heading firstText="Referral" secondText="rules" />

        <div className="divide-y divide-beige border-b border-beige">
          {rules.map((rule, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={rule.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                    {rule.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-md font-bold text-black">
                    {isOpen ? "-" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-2.5 pr-8 text-[14px] sm:text-[16px] leading-relaxed text-brown">
                    {rule.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
