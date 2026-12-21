"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Heading from "../utils/Heading";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";

type GenderFilter = "All" | "Girls" | "Boys";

interface Hostel {
  name: string;
  gender: "Girls" | "Boys";
  location: string;
  nearby: string;
  price: string;
  image: string;
  soldOut?: boolean;
  href: string;
}

const assets = useAssets();

const hostels: Hostel[] = [
  {
    name: "Delia By Hive",
    gender: "Boys",
    location: "Vile Parle West, Mumbai",
    nearby: "Near NMIMS, Mithibai, HR College",
    price: "₹40,000",
    image: assets.hostel1,
    href: "#hostels",
  },
  {
    name: "Travellers Inn By Hive",
    gender: "Girls",
    location: "Marine Lines, Mumbai",
    nearby: "Near Xavier's, HR, Jai Hind, KC",
    price: "₹43,000",
    image: assets.hostel2,
    href: "#hostels",
  },
  {
    name: "Dunhill By Hive",
    gender: "Boys",
    location: "Vile Parle West, Mumbai",
    nearby: "Near NMIMS, Mithibai, HR College",
    price: "₹40,000",
    image: assets.hostel3,
    href: "#hostels",
  },
  {
    name: "Bayside By Hive Hostels",
    gender: "Girls",
    location: "Pali Hill, Bandra, Mumbai",
    nearby: "Near NMIMS, Mithibai, HR College",
    price: "₹49,000",
    image: assets.hostel4,
    soldOut: true,
    href: "#hostels",
  },
  {
    name: "Aster A By Hive",
    gender: "Girls",
    location: "Vile Parle West, Mumbai",
    nearby: "Near NMIMS, Mithibai, HR College",
    price: "₹43,000",
    image: assets.hostel5,
    soldOut: true,
    href: "#hostels",
  },
  {
    name: "Exeter By Hive",
    gender: "Boys",
    location: "Navrangpura, Ahmedabad",
    nearby: "Near GLS College, Nirma, Ahmedabad",
    price: "₹14,500",
    image: assets.hostel6,
    href: "#hostels",
  },
];

const filterOptions: GenderFilter[] = ["All", "Girls", "Boys"];

export default function FeaturedHostels() {
  const [filter, setFilter] = useState<GenderFilter>("All");

  const filteredHostels =
    filter === "All"
      ? hostels
      : hostels.filter((item) => item.gender === filter);

  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto rounded-[32px] bg-cream px-6 sm:px-8 lg:px-16 py-10 sm:py-12 lg:py-16 space-y-6 sm:space-y-8 lg:space-y-10">
        {/* Header Row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow text="Featured in Mumbai" />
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
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredHostels.map((item, index) => (
            <HostelCard key={index} hostel={item} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link
            href="/hostels"
            className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
          >
            {`See all ${hostels.length} hostels`}
          </Link>
        </div>
      </div>
    </section>
  );
}


function HostelCard({ hostel }: { hostel: Hostel }) {
  return (
    <Link
      href={hostel.href}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white"
    >
      {/* Image */}
      <div className="relative w-full aspect-[12/7] overflow-hidden">
        <Image
          src={hostel.image}
          alt={hostel.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Gender Badge */}
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-black">
          {hostel.gender}
        </span>

        {/* Sold Out Badge */}
        {hostel.soldOut && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-black px-3 py-0.5 text-[11px] font-semibold text-yellow">
            Sold out &middot; join waitlist
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4 sm:px-6">
        <div className="space-y-1.5">
          <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-[#6B6252]">
            {hostel.location}
          </p>

          <h4 className="font-unbounded text-[16px] sm:text-[18px] lg:text-[23px] font-bold leading-snug text-black">
            {hostel.name}
          </h4>

          <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-[#6B6252]">
            {hostel.nearby}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-3">
          <div>
            <span className="block text-[11px] sm:text-[13px] font-medium text-brown/75">
              Starting at
            </span>

            <span className="font-unbounded font-bold text-[16px] sm:text-[18px] lg:text-[23px] text-black">
              {hostel.price}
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

