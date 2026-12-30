import Image from "next/image";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import ScrollReveal from "../animation/ScrollReveal";
import AnimatedImage from "../animation/AnimatedImage";

export default function AboutHero() {
  const assets = useAssets();

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:space-y-10 lg:px-20">
        {/* Header */}
        <div className="space-y-2">
          <Eyebrow text="About Hive" />
          <Heading
            firstText="Student housing in India deserved"
            secondText="better. So we built it."
            className="max-w-4xl"
          />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-2.5 lg:aspect-[2.6/1] lg:grid-cols-[1.42fr_1fr] lg:grid-rows-[2fr_1fr]">
          {/* Left Large Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-beige/40 lg:row-span-2 lg:aspect-auto lg:rounded-3xl">
            <AnimatedImage
              delay={0.4}
              src={assets.abouthero1}
              alt="Students collaborating at Hive Hostels"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          {/* Right Top - Dark Info Card */}
          <div className="relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-dark-brown p-5 text-white sm:p-8 lg:aspect-auto lg:rounded-3xl lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-16 w-20 rounded-bl-3xl bg-yellow sm:h-24 sm:w-28"
            />

            <p className="relative z-10 text-[14px] sm:text-[18px] lg:text-[20px] leading-[1.5]  text-white/90 max-w-[28rem]">
              The Hive Hostels is part of{" "}
              <span className="font-semibold text-yellow">Colstay</span>. We
              build premium living for students &mdash; rooms that feel like
              home, food that tastes like it, and a community you&apos;ll keep
              after graduation.
            </p>
          </div>

          {/* Right Bottom - Wide Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-beige/40 lg:aspect-auto lg:min-h-0 lg:rounded-3xl">
            <AnimatedImage
              delay={0.4}
              src={assets.abouthero2}
              alt="Hive Hostels outdoor dining and lounge"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
