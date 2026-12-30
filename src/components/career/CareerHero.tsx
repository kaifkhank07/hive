"use client";

import Image from "next/image";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import RotateMotion from "../animation/RotateMotion";
import ScrollReveal from "../animation/ScrollReveal";
import Marquee from "../animation/Marquee";
import { useAssets } from "@/data/assets";

interface GalleryImage {
  src: string;
  alt: string;
}

export default function CareerHero() {
  const assets = useAssets();

  const heroGallery: GalleryImage[] = [
    {
      src: assets.hiring1,
      alt: "Hive team collaborating with students",
    },
    {
      src: assets.hiring2,
      alt: "Outdoor terrace community space at Hive",
    },
    {
      src: assets.hiring3,
      alt: "Colorful outdoor hangout at Hive",
    },
    {
      src: assets.hiring4,
      alt: "Games and recreation lounge at Hive",
    },
    {
      src: assets.hiring5,
      alt: "Community event session at Hive",
    },
  ];

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14 space-y-10 sm:space-y-12">
      {/* Top Row: Text + Circular Hiring Badge */}
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <ScrollReveal stagger={0.08} className="max-w-2xl space-y-4 sm:space-y-5">
            <Eyebrow text="Careers" />

            <Heading
              firstText="India's coolest emerging tribe needs"
              secondText="you."
              secondTextClassName="mt-1 inline-block rounded-xl sm:rounded-2xl bg-black px-4 py-1 text-yellow"
            />

            <Description
              text="We're building a team that's friendly, disciplined and genuinely into community living — people who care about making students' lives better every day."
              className="max-w-xl"
            />
          </ScrollReveal>

          {/* Circular WE'RE HIRING Stamp */}
          <ScrollReveal className="shrink-0 self-start lg:-mt-4">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-yellow shadow-sm sm:h-42 sm:w-42">
              <RotateMotion direction="right" duration={16} className="h-full w-full">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="career-hiring-circle"
                      d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0"
                    />
                  </defs>
                  <text className="fill-black text-[10.5px] font-bold tracking-[0.22em] uppercase">
                    <textPath href="#career-hiring-circle" startOffset="0%">
                      WE&apos;RE HIRING • WE&apos;RE HIRING •
                    </textPath>
                  </text>
                </svg>
              </RotateMotion>
              <span
                className="absolute h-7 w-7 rounded-full bg-black sm:h-9 sm:w-9"
                aria-hidden="true"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Horizontal Marquee Photo Strip (matching DayInLife) */}
      <Marquee duration={30} repeat={2} pauseOnHover>
        {heroGallery.map((item, index) => (
          <div key={`${item.src}-${index}`} className="pr-4 sm:pr-5">
            <div className="group relative aspect-[4/3] w-[240px] shrink-0 overflow-hidden rounded-2xl bg-beige/40 sm:w-[280px] sm:rounded-3xl lg:w-[320px]">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 280px, 320px"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
