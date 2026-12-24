"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Description from "../utils/Description";
import Heading from "../utils/Heading";
import Eyebrow from "../utils/Eyebrow";
import { useMasterStore } from "@/store/useMasterStore";
import type { PublicInstitute } from "@/types/institute.types";

function getInstituteCityName(institute: PublicInstitute): string {
  if (
    institute.city &&
    typeof institute.city === "object" &&
    "city" in institute.city
  ) {
    return institute.city.city;
  }
  return "";
}

export default function FindNearCollege() {
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const {
    latestInstitutes,
    isLoadingLatestInstitutes,
    latestInstitutesError,
    fetchLatestInstitutes,
    publicCities,
  } = useMasterStore();

  useEffect(() => {
    if (latestInstitutes.length === 0) {
      // fetchLatestInstitutes({ limit: 12 });
      fetchLatestInstitutes();
    }
  }, [fetchLatestInstitutes, latestInstitutes.length]);

  const hostelCountByCity = useMemo(() => {
    const map = new Map<string, number>();
    for (const city of publicCities) {
      map.set(city.name.toLowerCase(), city.hostelCount ?? 0);
    }
    return map;
  }, [publicCities]);

  const cityTabs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const inst of latestInstitutes) {
      const cityName = getInstituteCityName(inst);
      if (!cityName) continue;
      counts.set(cityName, (counts.get(cityName) ?? 0) + 1);
    }

    const tabs: { city: string; count: number }[] = [
      { city: "All", count: latestInstitutes.length },
    ];
    for (const [city, count] of counts.entries()) {
      tabs.push({ city, count });
    }
    return tabs;
  }, [latestInstitutes]);

  const visibleColleges = useMemo(() => {
    if (selectedCity === "All") return latestInstitutes;
    return latestInstitutes.filter(
      (college) => getInstituteCityName(college) === selectedCity
    );
  }, [latestInstitutes, selectedCity]);

  const marqueeColleges = useMemo(() => {
    if (visibleColleges.length === 0) return [];
    const repeatCount = Math.max(1, Math.ceil(6 / visibleColleges.length));
    return Array.from({ length: repeatCount * 2 }, () => visibleColleges).flat();
  }, [visibleColleges]);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14 space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Header Row */}
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 space-y-6 sm:space-y-8 lg:space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <div>
              <Eyebrow text="Institutions" />
              <Heading
                firstText="Find a Hive near"
                secondText="your college."
                className="max-w-[48rem]"
                secondTextClassName="text-yellow"
              />
            </div>

            <Description
              text="Who said you can’t find an incredible hostel near your institute? PS: no more walking the literal extra mile to class."
              className="max-w-2xl"
            />
          </div>

          <Link
            href="/institute-listing"
            className="inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
          >
            {/* {latestInstitutes.length > 0
              ? `All ${latestInstitutes.length} ${latestInstitutes.length === 1 ? "institute" : "institutes"}`
              : "All institutes"} */}
            All Institutes
          </Link>
        </div>

        {/* City Filter Pills */}
        {cityTabs.length > 1 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {cityTabs.map((item) => {
              const isActive = selectedCity === item.city;
              return (
                <button
                  key={item.city}
                  type="button"
                  onClick={() => setSelectedCity(item.city)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium transition-colors ${isActive
                    ? "border-black bg-black text-white"
                    : "border-black/30 bg-transparent text-black hover:border-black"
                    }`}
                >
                  <span>{item.city}</span>
                  <span
                    className={`text-[11px] ${isActive ? "text-yellow" : "text-brown/70"
                      }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Horizontal College Cards */}
      {isLoadingLatestInstitutes && latestInstitutes.length === 0 ? (
        <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 flex gap-4 sm:gap-5 overflow-hidden">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex w-[250px] shrink-0 flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white animate-pulse"
            >
              <div className="aspect-[12/7] w-full bg-beige/70" />
              <div className="min-h-[104px] space-y-2.5 p-4 sm:px-5">
                <div className="h-5 w-40 rounded bg-beige/70" />
                <div className="h-3.5 w-28 rounded bg-beige/70" />
              </div>
            </div>
          ))}
        </div>
      ) : latestInstitutesError && latestInstitutes.length === 0 ? (
        <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 text-sm text-brown">
          {latestInstitutesError}
        </div>
      ) : marqueeColleges.length === 0 ? (
        <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 text-sm text-brown">
          No institutes available right now.
        </div>
      ) : (
        <div className="w-full overflow-hidden">
          <div
            key={selectedCity}
            className="college-marquee-track flex w-max items-stretch"
          >
            {marqueeColleges.map((college, index) => {
              const cityName = getInstituteCityName(college);
              const hostelCount = cityName
                ? hostelCountByCity.get(cityName.toLowerCase())
                : undefined;
              const nearbyText = cityName
                ? hostelCount && hostelCount > 0
                  ? `${cityName} · ${hostelCount} ${hostelCount === 1 ? "hostel" : "hostels"} nearby`
                  : cityName
                : "Hostels nearby";

              return (
                <div
                  key={`${college.id}-${index}`}
                  className="flex pr-4 sm:pr-5"
                >
                  <CollegeCard college={college} nearbyText={nearbyText} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes college-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .college-marquee-track {
          animation: college-marquee 30s linear infinite;
        }

        .college-marquee-track:has(.college-card:hover) {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

function CollegeCard({
  college,
  nearbyText,
}: {
  college: PublicInstitute;
  nearbyText: string;
}) {
  const imageUrl = college.image?.url || "";

  return (
    <Link
      href={`/institute-listing?institute=${encodeURIComponent(college.slug)}`}
      className="college-card group flex w-[250px] shrink-0 flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white transition-transform duration-200"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden bg-beige/40">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={college.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 250px, 280px"
          />
        ) : null}
      </div>

      {/* Details */}
      <div className="flex min-h-[104px] flex-1 flex-col justify-between gap-2 p-3 sm:p-4 sm:px-5">
        <h4 className="font-unbounded text-[15px] sm:text-[17px] font-bold leading-snug text-black">
          {college.name}
        </h4>
        <p className="text-[11px] sm:text-[13px] leading-relaxed font-medium text-brown/75">
          {nearbyText}
        </p>
      </div>
    </Link>
  );
}
