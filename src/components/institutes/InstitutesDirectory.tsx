"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Breadcrumb from "../utils/Breadcrumb";
import { useMasterStore } from "@/store/useMasterStore";
import type { PublicInstitute } from "@/types/institute.types";
import ScrollReveal from "../animation/ScrollReveal";

interface InstituteCityGroup {
  city: string;
  citySlug: string;
  eyebrow: string;
  ctaLabel: string;
  href: string;
  nearbyText: string;
  institutes: PublicInstitute[];
}

export default function InstitutesDirectory() {
  const [selectedCity, setSelectedCity] = useState<string>("All cities");
  const {
    publicInstitutes,
    isLoadingPublicInstitutes,
    publicInstitutesError,
    fetchPublicInstitutes,
  } = useMasterStore();

  useEffect(() => {
    if (publicInstitutes.length === 0) {
      fetchPublicInstitutes({ limit: 100 });
    }
  }, [fetchPublicInstitutes, publicInstitutes.length]);

  const instituteCityGroups = useMemo<InstituteCityGroup[]>(() => {
    const groupsMap = new Map<
      string,
      { city: string; citySlug: string; institutes: PublicInstitute[] }
    >();

    for (const inst of publicInstitutes) {
      const cityObj =
        inst.city && typeof inst.city === "object" && "city" in inst.city
          ? inst.city
          : null;
      const cityName = cityObj?.city || "Other";
      const citySlug = cityObj?.slug || "";

      const existing = groupsMap.get(cityName);
      if (existing) {
        existing.institutes.push(inst);
      } else {
        groupsMap.set(cityName, {
          city: cityName,
          citySlug,
          institutes: [inst],
        });
      }
    }

    return Array.from(groupsMap.values()).map((group) => {
      const instCount = group.institutes.length;
      const instLabel = `${instCount} ${instCount === 1 ? "institute" : "institutes"}`;

      return {
        city: group.city,
        citySlug: group.citySlug,
        eyebrow: instLabel,
        ctaLabel: `See ${group.city} hostels`,
        href: group.citySlug
          ? `/hostel-listing/${encodeURIComponent(group.citySlug)}`
          : "/hostel-listing",
        nearbyText: group.city,
        institutes: group.institutes,
      };
    });
  }, [publicInstitutes]);

  const totalInstitutes = publicInstitutes.length;
  const totalCities = instituteCityGroups.length;

  const cityTabs = useMemo(
    () => [
      { label: "All cities", count: totalInstitutes },
      ...instituteCityGroups.map((group) => ({
        label: group.city,
        count: group.institutes.length,
      })),
    ],
    [instituteCityGroups, totalInstitutes]
  );

  const visibleGroups = useMemo(
    () =>
      selectedCity === "All cities"
        ? instituteCityGroups
        : instituteCityGroups.filter((group) => group.city === selectedCity),
    [instituteCityGroups, selectedCity]
  );

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Institutes" }]}
        />

        {/* Page Header */}
        <ScrollReveal stagger={0.08} delay={0.2} className="space-y-4">
          <Eyebrow text="Institutes" />

          <h1 className="max-w-[60rem] font-unbounded text-4xl font-bold leading-[1.15] tracking-tight text-black sm:text-5xl lg:text-7xl">
            Your campus is{" "}
            <span className="inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl">
              closer
            </span>{" "}
            than you think.
          </h1>

          <Description
            text={
              isLoadingPublicInstitutes && totalInstitutes === 0
                ? "Loading colleges and universities across our cities..."
                : `${totalInstitutes} colleges and universities across ${totalCities} ${totalCities === 1 ? "city" : "cities"}. Pick yours and see which Hive is a short walk away.`
            }
            className="max-w-xl"
          />

          {/* City Filter Pills */}
          {cityTabs.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {cityTabs.map((tab) => {
                const isActive = selectedCity === tab.label;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setSelectedCity(tab.label)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${isActive
                      ? "border-black bg-black text-white"
                      : "border-black/30 bg-white text-black hover:border-black"
                      }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] ${isActive ? "text-yellow" : "text-brown/70"
                        }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollReveal>

        {/* City Sections */}
        {isLoadingPublicInstitutes && publicInstitutes.length === 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col overflow-hidden rounded-2xl border border-beige/70 bg-white sm:rounded-3xl animate-pulse"
              >
                <div className="aspect-[12/7] w-full bg-beige/50" />
                <div className="space-y-2 p-3 sm:p-4">
                  <div className="h-4 w-3/4 rounded bg-beige/60" />
                  <div className="h-3 w-1/2 rounded bg-beige/60" />
                </div>
              </div>
            ))}
          </div>
        ) : publicInstitutesError && publicInstitutes.length === 0 ? (
          <div className="rounded-2xl border border-beige/70 bg-white p-6 text-sm text-brown">
            {publicInstitutesError}
          </div>
        ) : visibleGroups.length === 0 ? (
          <div className="rounded-2xl border border-beige/70 bg-white p-6 text-sm text-brown">
            No institutes available right now.
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-14">
            {visibleGroups.map((group) => (
              <div key={group.city} className="space-y-5 sm:space-y-6">
                {/* City Header */}
                <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Eyebrow text={group.eyebrow} />
                    <h2 className="mt-1 font-unbounded text-2xl font-bold text-black sm:text-4xl">
                      {group.city}
                    </h2>
                  </div>

                  <Link
                    href={group.href}
                    className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-black px-5 py-2.5 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
                  >
                    {group.ctaLabel}
                  </Link>
                </ScrollReveal>

                {/* Institutes Grid (2 columns on mobile, 3 on md, 4 on lg) */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                  {group.institutes.map((institute, index) => (
                    <ScrollReveal
                      key={institute.id}
                      delay={(index % 4) * 0.06}
                      duration={0.55}
                      className="grid"
                    >
                      <InstituteCard
                        institute={institute}
                        nearbyText={
                          institute.hostelCount > 0
                            ? `${group.city} · ${institute.hostelCount} ${institute.hostelCount === 1 ? "hostel" : "hostels"} nearby`
                            : group.city
                        }
                      />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function InstituteCard({
  institute,
  nearbyText,
}: {
  institute: PublicInstitute;
  nearbyText: string;
}) {
  const imageUrl = institute.image?.url || "";

  return (
    <Link
      href={`/hostel-listing?institute=${encodeURIComponent(institute.slug)}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-beige/70 bg-white transition-transform duration-200 hover:-translate-y-1 sm:rounded-3xl"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden bg-beige/40">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={institute.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : null}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <h3 className="line-clamp-2 font-unbounded text-xs font-bold leading-snug text-black sm:text-sm lg:text-base">
          {institute.name}
        </h3>
        <p className="mt-2 sm:mt-4 text-[11px] font-medium text-brown/75 sm:text-xs">
          {nearbyText}
        </p>
      </div>
    </Link>
  );
}
