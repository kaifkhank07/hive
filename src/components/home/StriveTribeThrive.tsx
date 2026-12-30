"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";
import StickyStack from "../animation/StickyStack";

interface Pillar {
  step: string;
  title: string;
  description: string;
  image: string;
  cardClassName: string;
}

export default function StriveTribeThrive() {
  const assets = useAssets();

  const pillars: Pillar[] = [
    {
      step: "01 / 03",
      title: "Strive",
      description:
        "Convenience that frees your time for growth — plus counsellors for career guidance.",
      image: assets.pillar1,
      cardClassName: "bg-yellow text-black",
    },
    {
      step: "02 / 03",
      title: "Tribe",
      description:
        "A community built on collaboration. Your batchmates become your people.",
      image: assets.pillar2,
      cardClassName: "bg-dark-brown text-white",
    },
    {
      step: "03 / 03",
      title: "Thrive",
      description:
        "Technology and curated experiences that make hostel life feel effortless.",
      image: assets.pillar3,
      cardClassName: "bg-cream text-black",
    },
  ];

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:space-y-12 lg:px-20">
        {/* Centered Header */}
        <div className="text-center">
          <Eyebrow text="Play and work in equal parts" />
          <Heading
            firstText="Strive. Tribe."
            secondText="Thrive."
            className="mt-2"
          />
        </div>

        {/* Stacked Pillar Cards */}
        <StickyStack>
          {pillars.map((pillar) => (
            <PillarCard key={pillar.step} pillar={pillar} />
          ))}
        </StickyStack>
      </div>
    </section>
  );
}

function PillarCard({ pillar }: { pillar: Pillar }) {
  const cardRef = useRef<HTMLElement>(null);
  const baseHeightRef = useRef<number | null>(null);

  useEffect(() => {
    const card = cardRef.current;

    return () => {
      if (card) gsap.killTweensOf(card);
    };
  }, []);

  function handleMouseEnter() {
    if (window.innerWidth < 1024) return;

    const card = cardRef.current;
    if (!card) return;

    if (baseHeightRef.current === null) {
      baseHeightRef.current = card.getBoundingClientRect().height;
    }

    gsap.to(card, {
      height: baseHeightRef.current + 70,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card || baseHeightRef.current === null) return;

    gsap.to(card, {
      height: baseHeightRef.current,
      duration: 0.4,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(card, { clearProps: "height" });
        baseHeightRef.current = null;
      },
    });
  }

  return (
    <article
      // ref={cardRef}
      // onMouseEnter={handleMouseEnter}
      // onMouseLeave={handleMouseLeave}
      className={`grid grid-cols-1 grid-rows-[auto_1fr] overflow-hidden rounded-[28px] lg:h-[360px] lg:grid-cols-12 lg:grid-rows-none ${pillar.cardClassName}`}
    >
      {/* Left Content */}
      <div className="flex min-h-[240px] flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:min-h-[340px] lg:p-12">
        <span className="text-xs font-medium tracking-wider opacity-75">
          {pillar.step}
        </span>

        <div className="space-y-3">
          <Heading firstText={pillar.title} className={pillar.cardClassName} />
          <Description text={pillar.description} className="max-w-[28rem]" />
        </div>
      </div>

      {/* Right Image */}
      <div className="relative min-h-[220px] overflow-hidden sm:min-h-[280px] lg:col-span-6 lg:min-h-[340px]">
        <Image
          src={pillar.image}
          alt={pillar.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </article>
  );
}
