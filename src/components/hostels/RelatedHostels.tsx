"use client";

import Link from "next/link";
import { useEffect } from "react";
import Heading from "../utils/Heading";
import HostelCatalogCard from "./HostelCatalogCard";
import { useHostelStore } from "@/store/useHostelStore";
import ScrollReveal from "../animation/ScrollReveal";

export default function RelatedHostels({ slug }: { slug: string }) {
  const {
    publicHostelDetail,
    relatedHostels,
    isLoadingRelatedHostels,
    fetchRelatedHostels,
  } = useHostelStore();

  useEffect(() => {
    if (slug) {
      void fetchRelatedHostels(slug, 3);
    }
  }, [slug, fetchRelatedHostels]);

  const currentHostel =
    publicHostelDetail && publicHostelDetail.slug === slug
      ? publicHostelDetail
      : null;

  const cityObj =
    currentHostel?.location?.city &&
      typeof currentHostel.location.city === "object" &&
      "city" in currentHostel.location.city
      ? currentHostel.location.city
      : null;
  const cityName = cityObj?.city || "";

  if (!isLoadingRelatedHostels && relatedHostels.length === 0) {
    return null;
  }

  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 rounded-[32px] bg-cream px-6 py-10 sm:space-y-8 sm:px-8 sm:py-12 lg:space-y-10 lg:px-16 lg:py-16">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            firstText={cityName ? "More in" : "More Hive"}
            secondText={cityName || "hostels"}
          />

          <Link
            href={
              cityObj?.slug
                ? `/hostel-listing?city=${encodeURIComponent(cityObj.slug)}`
                : "/hostel-listing"
            }
            className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
          >
            {cityName ? `All ${cityName} hostels` : "All hostels"}
          </Link>
        </ScrollReveal>

        {/* Cards */}
        {isLoadingRelatedHostels && relatedHostels.length === 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 animate-pulse">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white"
              >
                <div className="aspect-[12/7] w-full bg-beige/60" />
                <div className="space-y-2.5 p-5">
                  <div className="h-3.5 w-28 rounded bg-beige/60" />
                  <div className="h-5 w-44 rounded bg-beige/60" />
                  <div className="h-3.5 w-36 rounded bg-beige/60" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {relatedHostels.map((hostel, index) => (
              <ScrollReveal
                key={hostel.id}
                delay={(index % 3) * 0.06}
                duration={0.55}
                className="grid"
              >

                <HostelCatalogCard key={hostel.id} hostel={hostel} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
