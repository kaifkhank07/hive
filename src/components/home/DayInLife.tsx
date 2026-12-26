"use client";

import Image from "next/image";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import { useAssets } from "@/data/assets";

interface DayMoment {
  time: string;
  title: string;
  description: string;
  image: string;
}

const assets = useAssets();

const dayMoments: DayMoment[] = [
  {
    time: "08:00",
    title: "Breakfast is on",
    description: "Fresh, hot and already made.",
    image: assets.day1,
  },
  {
    time: "09:40",
    title: "Walk to class",
    description: "Most Hive hostels sit minutes from campus.",
    image: assets.day2,
  },
  {
    time: "14:00",
    title: "Back to a made bed",
    description: "Fully furnished, cleaned, quiet.",
    image: assets.day3,
  },
  {
    time: "18:30",
    title: "Table tennis finals",
    description: "Loser buys chai. House rules.",
    image: assets.day4,
  },
  {
    time: "21:00",
    title: "Rooftop dinner",
    description: "City lights, good food, better company.",
    image: assets.day5,
  },
  {
    time: "23:30",
    title: "Fairy-light talks",
    description: "The conversations you’ll remember.",
    image: assets.day6,
  },
];

export default function DayInLife() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14 space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Header Row */}
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Heading
          firstText="A day in the life at the"
          secondText="hive."
          className="max-w-2xl"
          secondTextClassName="text-yellow"
        />

        <Description
          text="Scroll sideways - this is a regular Tuesday, not a brochure."
          className="max-w-[18rem]"
        />
      </div>

      {/* Horizontal Cards */}
      <div className="w-full overflow-hidden">
        <div className="day-marquee-track flex w-max items-center">
          {[...dayMoments, ...dayMoments].map((item, index) => (
            <div key={`${item.time}-${index}`} className="pr-4 sm:pr-5">
              <DayMomentCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes day-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .day-marquee-track {
          animation: day-marquee 30s linear infinite;
        }

        .day-marquee-track:has(.day-card:hover) {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

function DayMomentCard({ item }: { item: DayMoment }) {
  return (
    <article className="day-card group relative aspect-[3/3.9] w-[230px] shrink-0 overflow-hidden rounded-3xl bg-black sm:w-[250px] lg:w-[265px]">
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 640px) 230px, (max-width: 1024px) 250px, 265px"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      {/* Time Badge */}
      <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-3 py-1 text-[11px] font-unbounded font-bold text-black">
        {item.time}
      </span>

      {/* Bottom Text (fixed height so all titles start at the same position) */}
      <div className="absolute inset-x-0 bottom-0 flex h-[108px] flex-col justify-start p-4 sm:h-[126px] sm:p-5">
        <h4 className="font-unbounded text-base sm:text-lg lg:text-[23px] font-bold leading-snug text-white">
          {item.title}
        </h4>
        <p className="mt-1 line-clamp-2 text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-white/80">
          {item.description}
        </p>
      </div>
    </article>
  );
}
