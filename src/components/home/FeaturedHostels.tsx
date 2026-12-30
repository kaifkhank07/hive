"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Heading from "../utils/Heading";
import Eyebrow from "../utils/Eyebrow";
import { useHostelStore } from "@/store/useHostelStore";
import type { SafeHostel, TenantType } from "@/types/hostel.types";
import ScrollReveal from "../animation/ScrollReveal";

type GenderFilter = "All" | "Girls" | "Boys";

const filterOptions: GenderFilter[] = ["All", "Girls", "Boys"];

function formatTenantLabel(tenantType: TenantType): string {
  if (tenantType === "girls") return "Girls";
  if (tenantType === "boys") return "Boys";
  return "Co-Ed";
}

function formatLocationText(hostel: SafeHostel): string {
  const rawCity = hostel.location?.city;
  const cityName =
    rawCity && typeof rawCity === "object" && "city" in rawCity
      ? rawCity.city
      : "";

  const rawLocality = hostel.location?.locality;
  const localityNames = Array.isArray(rawLocality)
    ? rawLocality
      .map((loc) =>
        loc && typeof loc === "object" && "name" in loc ? loc.name : ""
      )
      .filter(Boolean)
    : rawLocality && typeof rawLocality === "object" && "name" in rawLocality
      ? [rawLocality.name]
      : [];

  const combined = [...localityNames, cityName].filter(Boolean).join(", ");
  return combined || hostel.location?.address || "";
}

function formatNearbyText(hostel: SafeHostel): string {
  const instituteLabels = (hostel.institute || [])
    .map((entry) => {
      const inst = entry?.institute;
      const name =
        inst && typeof inst === "object" && "name" in inst ? inst.name : "";
      if (!name) return "";
      // return entry.distance ? `${name} (${entry.distance})` : name;
      return name;
    })
    .filter(Boolean);

  if (instituteLabels.length > 0) {
    return `Near ${instituteLabels.join(", ")}`;
  }

  return hostel.subtitle || hostel.location?.address || "";
}

export default function FeaturedHostels() {
  const [filter, setFilter] = useState<GenderFilter>("All");
  const {
    latestHostels,
    isLoadingLatestHostels,
    latestHostelsError,
    fetchLatestHostels,
  } = useHostelStore();

  useEffect(() => {
    if (latestHostels.length === 0) {
      fetchLatestHostels({ limit: 6 });
    }
  }, [fetchLatestHostels, latestHostels.length]);

  const filteredHostels = useMemo(() => {
    if (filter === "All") return latestHostels;
    const targetType = filter.toLowerCase();
    return latestHostels.filter((item) => item.tenantType === targetType);
  }, [filter, latestHostels]);

  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto rounded-[32px] bg-cream px-6 sm:px-8 lg:px-16 py-10 sm:py-12 lg:py-16 space-y-6 sm:space-y-8 lg:space-y-10">
        {/* Header Row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow text="Featured Hostels" />
            <Heading
              firstText="Walk to class. Not"
              secondText="across the city."
              className="max-w-[60rem]"
            />
          </div>

          {/* Filter Pills */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-beige bg-white p-1">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${filter === option
                  ? "bg-black text-white"
                  : "text-brown hover:text-black"
                  }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Hostels Grid */}
        {isLoadingLatestHostels && latestHostels.length === 0 ? (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col overflow-hidden rounded-3xl bg-white animate-pulse"
              >
                <div className="w-full aspect-[12/7] bg-beige/70" />
                <div className="p-4 sm:px-6 space-y-3">
                  <div className="h-3.5 w-32 rounded bg-beige/70" />
                  <div className="h-6 w-48 rounded bg-beige/70" />
                  <div className="h-3.5 w-40 rounded bg-beige/70" />
                  <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-3">
                    <div className="h-7 w-24 rounded bg-beige/70" />
                    <div className="h-9 w-9 rounded-full bg-beige/70" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : latestHostelsError && latestHostels.length === 0 ? (
          <div className="rounded-2xl border border-beige bg-white px-6 py-10 text-center text-sm text-brown">
            {latestHostelsError}
          </div>
        ) : filteredHostels.length === 0 ? (
          <div className="rounded-2xl border border-beige bg-white px-6 py-10 text-center text-sm text-brown">
            No hostels found for this filter.
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredHostels.map((item) => (
              <HostelCard key={item.id} hostel={item} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link
            href="/hostel-listing"
            className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
          >
            See all hostels
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}

function HostelCard({ hostel }: { hostel: SafeHostel }) {
  const locationText = formatLocationText(hostel);
  const nearbyText = formatNearbyText(hostel);
  const imageUrl = hostel.frontImage?.url || "";
  const formattedPrice = `₹${(hostel.rent?.amount ?? 0).toLocaleString("en-IN")}`;

  return (
    <Link
      href={`/hostel-detail/${encodeURIComponent(hostel.slug)}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white"
    >
      {/* Image */}
      <div className="relative w-full aspect-[12/7] overflow-hidden bg-beige/40">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={hostel.title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : null}

        {/* Gender Badge */}
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-black">
          {formatTenantLabel(hostel.tenantType)}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4 sm:px-6">
        <div className="space-y-1.5">
          {locationText ? (
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-[#6B6252]">
              {locationText}
            </p>
          ) : null}

          <h4 className="font-unbounded text-[16px] sm:text-[18px] lg:text-[23px] font-bold leading-snug text-black">
            {hostel.title}
          </h4>

          {nearbyText ? (
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-[#6B6252]">
              {nearbyText}
            </p>
          ) : null}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-3">
          <div>
            <span className="block text-[11px] sm:text-[13px] font-medium text-brown/75">
              Starting at
            </span>

            <span className="font-unbounded font-bold text-[16px] sm:text-[18px] lg:text-[23px] text-black">
              {formattedPrice}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-yellow text-sm font-bold text-black transition-transform duration-200 group-hover:scale-105"
          >
            &#8599;
          </span>
        </div>
      </div>
    </Link>
  );
}
