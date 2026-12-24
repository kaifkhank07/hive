"use client";

import { useState } from "react";
import Link from "next/link";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import ScheduleVisitModal from "../shared/ScheduleVisitModal";

export default function BookVisitCta() {
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-black bg-yellow overflow-hidden rounded-[32px]">
          {/* Decorative Top Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-24 z-0 hidden h-40 w-48 rounded-b-[40px] bg-[#FFD466] lg:block"
          />

          {/* Left Content */}
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3 sm:space-y-4">
              <Heading
                firstText="See your room before"
                secondText="you book it."
                className="max-w-xl"
              />

              <Description text="Schedule a visit or get a callback — the team replies the same day." />
            </div>

            {/* Right Content */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsVisitModalOpen(true)}
                className="cursor-pointer rounded-full border border-black bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-transparent hover:text-black"
              >
                Schedule a visit
              </button>
              <Link
                href="/refer-and-earn"
                className="rounded-full border border-black px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-yellow"
              >
                Refer a friend
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ScheduleVisitModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />
    </section>
  );
}
