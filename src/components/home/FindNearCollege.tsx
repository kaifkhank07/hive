"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Description from "../utils/Description";
import Heading from "../utils/Heading";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";

type CityKey = "Mumbai" | "Ahmedabad" | "Noida";
type CityFilter = "All" | CityKey;

interface College {
  name: string;
  city: CityKey;
  nearbyText: string;
  image: string;
  href: string;
}

const assets = useAssets();

const colleges: College[] = [
  {
    name: "Mithibai College",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel1,
    href: "#institutes",
  },
  {
    name: "UPG College",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel2,
    href: "#institutes",
  },
  {
    name: "Mukesh Patel College of Engineering",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel3,
    href: "#institutes",
  },
  {
    name: "NM College",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel4,
    href: "#institutes",
  },
  {
    name: "ISME",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel5,
    href: "#institutes",
  },
  {
    name: "Atlas SkillTech University",
    city: "Mumbai",
    nearbyText: "Mumbai · 14+ hostels nearby",
    image: assets.hostel6,
    href: "#institutes",
  },
  {
    name: "GLS University",
    city: "Ahmedabad",
    nearbyText: "Ahmedabad · 3 hostels nearby",
    image: assets.hostel7,
    href: "#institutes",
  },
  {
    name: "Nirma University",
    city: "Ahmedabad",
    nearbyText: "Ahmedabad · 3 hostels nearby",
    image: assets.hostel8,
    href: "#institutes",
  },
  {
    name: "Amity University",
    city: "Noida",
    nearbyText: "Noida · 2 hostels nearby",
    image: assets.hostel1,
    href: "#institutes",
  },
];

const cityTabs: { city: CityFilter; count: number }[] = [
  { city: "All", count: colleges.length },
  {
    city: "Mumbai",
    count: colleges.filter((item) => item.city === "Mumbai").length,
  },
  {
    city: "Ahmedabad",
    count: colleges.filter((item) => item.city === "Ahmedabad").length,
  },
  {
    city: "Noida",
    count: colleges.filter((item) => item.city === "Noida").length,
  },
];

export default function FindNearCollege() {
  const [selectedCity, setSelectedCity] = useState<CityFilter>("All");

  const visibleColleges =
    selectedCity === "All"
      ? colleges
      : colleges.filter((college) => college.city === selectedCity);

  const repeatCount = Math.max(1, Math.ceil(6 / visibleColleges.length));
  const marqueeColleges = Array.from(
    { length: repeatCount * 2 },
    () => visibleColleges
  ).flat();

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
            href="/institutes"
            className="inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
          >
            All 24 institutes
          </Link>
        </div>

        {/* City Filter Pills */}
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


      </div>

      {/* Horizontal College Cards */}
      <div className="w-full overflow-hidden">
        <div
          key={selectedCity}
          className="college-marquee-track flex w-max items-stretch"
        >
          {marqueeColleges.map((college, index) => (
            <div
              key={`${college.name}-${index}`}
              className="flex pr-4 sm:pr-5"
            >
              <CollegeCard college={college} />
            </div>
          ))}
        </div>
      </div>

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

function CollegeCard({ college }: { college: College }) {
  return (
    <Link
      href={college.href}
      className="college-card group flex w-[250px] shrink-0 flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white transition-transform duration-200"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden">
        <Image
          src={college.image}
          alt={college.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 250px, 280px"
        />
      </div>

      {/* Details */}
      <div className="flex min-h-[104px] flex-1 flex-col justify-between gap-2 p-3 sm:p-4 sm:px-5">
        <h4 className="font-unbounded text-[15px] sm:text-[17px] font-bold leading-snug text-black">
          {college.name}
        </h4>
        <p className="text-[11px] sm:text-[13px] leading-relaxed font-medium text-brown/75">{college.nearbyText}</p>
      </div>
    </Link>
  );
}
