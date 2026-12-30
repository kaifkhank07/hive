"use client";

import Heading from "../utils/Heading";
import Marquee from "../animation/Marquee";
import ScrollReveal from "../animation/ScrollReveal";

interface Testimonial {
  quote: string;
  name: string;
  location: string;
  initial: string;
}

const topRowTestimonials: Testimonial[] = [
  {
    quote:
      "I was nervous about moving in, but the Bayside team made me feel at home from day one.",
    name: "Preeti Kuber",
    location: "Bayside",
    initial: "P",
  },
  {
    quote:
      "10/10 for Bayside. Respectful staff and the place is always spotless.",
    name: "Zara Lokhandwala",
    location: "Bayside Mumbai",
    initial: "Z",
  },
  {
    quote:
      "Great people, great value — and Hive ended up giving me my first job.",
    name: "Akshat Sharma",
    location: "Noida",
    initial: "A",
  },
  {
    quote:
      "I met people from fields I'd never have crossed paths with otherwise.",
    name: "Pratham",
    location: "Mumbai",
    initial: "P",
  },
  {
    quote:
      "Our property manager at Skyee always kept us in the loop.",
    name: "Jay Kriplani",
    location: "Noida",
    initial: "J",
  },
];

const bottomRowTestimonials: Testimonial[] = [
  {
    quote:
      "Our property manager at Skyee always kept us in the loop.",
    name: "Jay Kriplani",
    location: "Noida",
    initial: "J",
  },
  {
    quote:
      "I met people from fields I'd never have crossed paths with otherwise.",
    name: "Pratham",
    location: "Mumbai",
    initial: "P",
  },
  {
    quote:
      "Great people, great value — and Hive ended up giving me my first job.",
    name: "Akshat Sharma",
    location: "Noida",
    initial: "A",
  },
  {
    quote:
      "10/10 for Bayside. Respectful staff and the place is always spotless.",
    name: "Zara Lokhandwala",
    location: "Bayside Mumbai",
    initial: "Z",
  },
  {
    quote:
      "I was nervous about moving in, but the Bayside team made me feel at home from day one.",
    name: "Preeti Kuber",
    location: "Bayside",
    initial: "P",
  },
];

export default function TribeSpoken() {
  return (
    <ScrollReveal stagger={0.08} delay={0.2} className="w-full py-6 sm:py-8 lg:py-14 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <Heading firstText="The tribe" secondText="has spoken." />
      </div>

      {/* Dual Opposite-Direction Marquee Rows */}
      <div className="space-y-4 sm:space-y-5">
        {/* Top Row: Scrolls Left */}
        <Marquee
          direction="left"
          duration={45}
          repeat={4}
          pauseOnHover
          trackClassName="items-stretch"
        >
          {topRowTestimonials.map((item, index) => (
            <div key={`top-${index}`} className="flex self-stretch pr-4 sm:pr-5">
              <TestimonialCard item={item} variant="white" />
            </div>
          ))}
        </Marquee>

        {/* Bottom Row: Scrolls Right */}
        <Marquee
          direction="right"
          duration={45}
          repeat={4}
          pauseOnHover
          trackClassName="items-stretch"
        >
          {bottomRowTestimonials.map((item, index) => (
            <div key={`bottom-${index}`} className="flex self-stretch pr-4 sm:pr-5">
              <TestimonialCard item={item} variant="cream" />
            </div>
          ))}
        </Marquee>
      </div>
    </ScrollReveal>
  );
}

function TestimonialCard({
  item,
  variant,
}: {
  item: Testimonial;
  variant: "white" | "cream";
}) {
  const isCream = variant === "cream";

  return (
    <article
      className={`tribe-card flex min-h-[160px] w-[300px] shrink-0 flex-col justify-between rounded-3xl border p-5 sm:w-[340px] sm:p-6 ${isCream
        ? "border-beige bg-cream"
        : "border-beige/70 bg-white"
        }`}
    >
      <p className="text-[12px] sm:text-[16px] leading-relaxed text-black">
        &ldquo;{item.quote}&rdquo;
      </p>

      <div className="mt-5 flex items-center gap-3">
        <span
          className={`flex h-10 w-10  shrink-0 items-center justify-center rounded-full text-xs font-bold ${isCream ? "bg-black text-white" : "bg-yellow text-black"
            }`}
        >
          {item.initial}
        </span>

        <div className="leading-tight">
          <p className="text-[14px] sm:text-[16px] font-bold text-black">{item.name}</p>
          <p className="text-[12px] sm:text-[14px] text-brown">{item.location}</p>
        </div>
      </div>
    </article>
  );
}
