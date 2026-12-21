"use client";

import Image from "next/image";
import { useId, useState } from "react";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import { useAssets } from "@/data/assets";

const cities = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad"];

export default function Hero() {
  const [city, setCity] = useState("Mumbai");
  const [college, setCollege] = useState("");

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <section className="w-full sm:min-h-[85vh] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      <div className="w-full max-w-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 lg:px-12">
        {/* Left Content */}
        <div className="space-y-6 sm:space-y-8">
          {/* Announcement Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-beige bg-white/80 p-1.5 pr-4">
            <span className="rounded-full bg-black px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-yellow">
              New
            </span>
            <span className="text-xs font-medium text-brown sm:text-sm">
              Admissions Open for 2026&ndash;27 | Book Your Bed Early
            </span>
          </div>

          {/* Headline */}
          <Heading
            firstText="Your space. Your"
            secondText="People."
            secondTextClassName="mt-1 inline-block rounded-xl sm:rounded-2xl bg-yellow px-4 py-1 text-black"
          />

          {/* Subtitle */}
          <Description
            text="Fully furnished hostels a short walk from Mumbai's top colleges - meals, Wi-Fi, laundry, gym and your new favourite people, all in one rent."
            className="max-w-[30rem]"
          />

          <HeroCollage className="lg:hidden" />

          {/* Room Finder Bar */}
          <form
            onSubmit={handleSearch}
            className="flex max-w-xl flex-col items-stretch gap-3 rounded-3xl border border-beige bg-white p-2 sm:flex-row sm:items-center sm:rounded-2xl sm:pl-6"
          >
            {/* City Field */}
            <div className="flex flex-col px-3 py-1 sm:min-w-[130px] sm:px-0">
              <label
                htmlFor="hero-city"
                className="text-[10px] font-semibold uppercase tracking-wider text-brown/70"
              >
                City
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="hero-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-5 text-sm font-medium text-black outline-none"
                >
                  {cities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-brown"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 8l4 4 4-4" />
                </svg>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden h-8 w-px bg-beige sm:block" />

            {/* College Field */}
            <div className="flex flex-1 flex-col px-3 py-1 sm:px-0">
              <label
                htmlFor="hero-college"
                className="text-[10px] font-semibold uppercase tracking-wider text-brown/70"
              >
                College
              </label>
              <input
                id="hero-college"
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="NMIMS, Xavier's, KC.."
                className="mt-0.5 w-full bg-transparent text-sm text-black placeholder:text-brown/50 outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-black px-6 py-3.5 text-sm font-semibold text-yellow transition-colors hover:bg-brown cursor-pointer"
            >
              Find my room
              <span aria-hidden="true">&rarr;</span>
            </button>
          </form>
        </div>


        {/* Right Collage */}
        <HeroCollage className="hidden lg:block" />
      </div>
    </section>
  );
}

function HeroCollage({ className = "" }: { className?: string }) {
  const circlePathId = useId();
  const assets = useAssets();

  return (
    <div className={`relative lg:pl-8 ${className}`}>
      {/* Outer Image Container */}
      <div className="max-w-lg mx-auto">
        <div className="relative z-10 w-[62%] max-w-[295px] -rotate-6 rounded-[26px] bg-white p-1.5">
          <div className="relative aspect-square w-full overflow-hidden rounded-[20px]">
            <Image
              src={assets.hero1}
              alt="Furnished Hive Hostels bedroom"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 640px) 62vw, 295px"
            />
          </div>
        </div>

        <div className="relative z-0 -mt-36 ml-auto w-[60%] max-w-[285px] rotate-3 rounded-[26px] bg-white p-1.5 sm:-mt-44">
          <div className="relative aspect-[3/3.5] w-full overflow-hidden rounded-[20px]">
            <Image
              src={assets.hero2}
              alt="Hive Hostels rooftop dining lounge"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 640px) 60vw, 285px"
            />
          </div>
        </div>
      </div>

      {/* Bottom-left Floating Badges */}
      <div className="relative z-20 flex items-center -mt-12 sm:ml-16 lg:ml-0 sm:-mt-24">
        {/* More to Life Card */}
        <div className="relative z-10 rounded-2xl border border-beige/70 bg-white px-5 py-3.5">
          <p className="font-unbounded text-sm font-bold text-black sm:text-base">
            More to Life
          </p>
          <p className="mt-0.5 whitespace-nowrap text-xs text-brown">
            More Moments. More Memories.
          </p>
        </div>

        {/* Circular Stats Stamp */}
        <div className="-ml-6 flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-black sm:h-36 sm:w-36">
          <svg
            viewBox="0 0 140 140"
            className="h-full w-full"
            aria-label="10,000+ Students, 19 Hostels, 8 Cities"
          >
            <defs>
              <path
                id={circlePathId}
                d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
              />
            </defs>
            <text
              fill="var(--color-yellow)"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="2"
            >
              <textPath href={`#${circlePathId}`} startOffset="0%">
                10,000+ STUDENTS • 19 HOSTELS • 8 CITIES •
              </textPath>
            </text>
            <polygon
              points="70,51 86,60.5 86,79.5 70,89 54,79.5 54,60.5"
              fill="var(--color-yellow)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
