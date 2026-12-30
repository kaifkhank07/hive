"use client";

import { useState } from "react";
import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

interface ExpectCardData {
  number: string;
  title: string;
  description: string;
  cardClass: string;
  numberClass: string;
}

const expectCards: ExpectCardData[] = [
  {
    number: "01",
    title: "Entrepreneur guidance",
    description:
      "A network of founders and professionals from every walk of life, guiding students who want to build something of their own.",
    cardClass: "bg-yellow text-black",
    numberClass: "text-black/85",
  },
  {
    number: "02",
    title: "Business events",
    description:
      "Talk shows and interactive sessions with our network — the real-world knowledge college doesn’t cover.",
    cardClass: "bg-dark-brown text-white",
    numberClass: "text-white/90",
  },
  {
    number: "03",
    title: "Proficiency workshops",
    description:
      "Hands-on workshops to apply what you learn and get sharper in the field you want to work in.",
    cardClass: "bg-cream text-black border border-beige",
    numberClass: "text-black/85",
  },
];

interface ExpectCardProps {
  card: ExpectCardData;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function ExpectCard({
  card,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}: ExpectCardProps) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-8 aspect-[4/5] sm:aspect-auto sm:h-[340px] md:h-[390px] lg:h-[440px] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isHovered ? "sm:flex-[2_1_0%]" : "sm:flex-[1_1_0%]"
        } ${card.cardClass}`}
    >
      <span
        className={`font-unbounded text-4xl sm:text-5xl lg:text-6xl font-bold ${card.numberClass}`}
      >
        {card.number}
      </span>

      <div className="space-y-3 sm:space-y-0">
        <h3
          className={`max-w-[16rem] font-unbounded text-lg sm:text-xl lg:text-2xl font-bold leading-snug transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isHovered ? "sm:pb-3" : "sm:pb-10"
            }`}
        >
          {card.title}
        </h3>

        <div
          className={`grid transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] grid-rows-[1fr] opacity-100 translate-y-0 ${isHovered
            ? "sm:grid-rows-[1fr] sm:opacity-100 sm:translate-y-0"
            : "sm:grid-rows-[0fr] sm:opacity-0 sm:translate-y-2"
            }`}
        >
          <div className="overflow-hidden">
            <p className="font-unbounded text-sm lg:text-base font-light leading-relaxed max-w-[34rem]">
              {card.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WhatToExpect() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <ScrollReveal
        stagger={0.08}
        delay={0.2}
        className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20"
      >
        <Heading firstText="What to expect." />

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
          {expectCards.map((card, index) => (
            <ExpectCard
              key={card.number}
              card={card}
              isHovered={hoveredIndex === index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        <p className="text-xs font-medium text-brown/75 sm:text-sm">
          Hover a panel to open it.
        </p>
      </ScrollReveal>
    </section>
  );
}
