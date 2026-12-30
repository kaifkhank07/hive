"use client";

import { useEffect } from "react";
import Link from "next/link";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import { useMasterStore } from "@/store/useMasterStore";
import ScrollReveal from "../animation/ScrollReveal";

export default function PickYourCity() {
  const {
    publicCities,
    isLoadingPublicCities,
    publicCitiesError,
    fetchPublicCities,
  } = useMasterStore();

  useEffect(() => {
    if (publicCities.length === 0) {
      fetchPublicCities();
    }
  }, [fetchPublicCities, publicCities.length]);

  const totalHostels = publicCities.reduce(
    (sum, city) => sum + (city.hostelCount ?? 0),
    0
  );
  const totalCities = publicCities.length;

  const summaryText =
    isLoadingPublicCities && totalCities === 0
      ? "Loading cities & hostels..."
      : `${totalHostels} ${totalHostels === 1 ? "hostel" : "hostels"} · ${totalCities} ${totalCities === 1 ? "city" : "cities"} · more on the way`;

  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-6 sm:py-8 lg:py-14">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto space-y-6 sm:space-y-8 lg:space-y-10">
        {/* Header Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading firstText="Pick your" secondText="city." />

          <Description text={summaryText} className="max-w-[20rem]" />
        </div>

        {/* City List */}
        <div className="border-t border-black/75">
          {isLoadingPublicCities && publicCities.length === 0 ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-black/75 py-5 sm:py-6 animate-pulse"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <div className="hidden sm:block h-4 w-6 rounded bg-beige" />
                  <div className="h-8 sm:h-10 w-40 sm:w-56 rounded bg-beige" />
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="h-8 w-24 rounded-full bg-beige" />
                  <div className="h-5 w-5 rounded bg-beige" />
                </div>
              </div>
            ))
          ) : publicCitiesError && publicCities.length === 0 ? (
            <div className="border-b border-black/75 py-8 text-sm text-brown">
              {publicCitiesError}
            </div>
          ) : publicCities.length === 0 ? (
            <div className="border-b border-black/75 py-8 text-sm text-brown">
              No cities available right now.
            </div>
          ) : (
            publicCities.map((item, index) => {
              const count = item.hostelCount ?? 0;
              const statsLabel =
                count > 0
                  ? `${count} ${count === 1 ? "hostel" : "hostels"}`
                  : "Opening soon";

              return (
                <Link
                  key={item.id}
                  href={`/hostel-listing/${encodeURIComponent(item.slug)}`}
                  className="group flex items-center justify-between border-b border-black/75 py-5 transition-colors hover:bg-cream/50 sm:py-6"
                >
                  {/* Index & City Name */}
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="hidden sm:block text-md font-medium tabular-nums text-brown/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-unbounded text-2xl font-bold tracking-tight text-black transition-transform duration-200 group-hover:translate-x-2 sm:text-4xl lg:text-[42px] capitalize">
                      {item.name}
                    </span>
                  </div>

                  {/* Stats Pill & Arrow */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="whitespace-nowrap rounded-full border border-black/40 px-3.5 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium text-black transition-colors group-hover:border-yellow group-hover:bg-yellow">
                      {statsLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-lg sm:text-xl text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      &#8599;
                    </span>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
