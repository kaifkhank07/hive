"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  instituteCityGroups,
  type InstituteCity,
  type InstituteItem,
} from "@/data/institutes";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Breadcrumb from "../utils/Breadcrumb";

type CityFilter = "All cities" | InstituteCity;

const totalInstitutes = instituteCityGroups.reduce(
  (sum, group) => sum + group.institutes.length,
  0
);

const cityTabs: { label: CityFilter; count: number }[] = [
  { label: "All cities", count: totalInstitutes },
  ...instituteCityGroups.map((group) => ({
    label: group.city,
    count: group.institutes.length,
  })),
];

export default function InstitutesDirectory() {
  const [selectedCity, setSelectedCity] = useState<CityFilter>("All cities");

  const visibleGroups =
    selectedCity === "All cities"
      ? instituteCityGroups
      : instituteCityGroups.filter((group) => group.city === selectedCity);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Institutes" },
          ]}
        />

        {/* Page Header */}
        <div className="space-y-4">
          <Eyebrow text="Institutes" />

          <h1 className="max-w-4xl font-unbounded text-4xl font-bold leading-[1.15] tracking-tight text-black sm:text-5xl lg:text-7xl">
            Your campus is{" "}
            <span className="inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl">
              closer
            </span>{" "}
            than you think.
          </h1>

          <Description
            text={`${totalInstitutes} colleges and universities across 3 cities. Pick yours and see which Hive is a short walk away.`}
            className="max-w-xl"
          />

          {/* City Filter Pills */}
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
        </div>

        {/* City Sections */}
        <div className="space-y-12 sm:space-y-14">
          {visibleGroups.map((group) => (
            <div key={group.city} className="space-y-5 sm:space-y-6">
              {/* City Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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
              </div>

              {/* Institutes Grid (2 columns on mobile, 3 on md, 4 on lg) */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                {group.institutes.map((institute) => (
                  <InstituteCard key={institute.name} institute={institute} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstituteCard({ institute }: { institute: InstituteItem }) {
  return (
    <Link
      href={institute.href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-beige/70 bg-white transition-transform duration-200 hover:-translate-y-1 sm:rounded-3xl"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden bg-beige/40">
        <Image
          src={institute.image}
          alt={institute.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <h3 className="line-clamp-2 font-unbounded text-xs font-bold leading-snug text-black sm:text-sm lg:text-base">
          {institute.name}
        </h3>
        <p className="mt-2 text-[11px] font-medium text-brown/75 sm:text-xs">
          {institute.nearbyText}
        </p>
      </div>
    </Link>
  );
}
