import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

interface BeliefItem {
  step: string;
  title: string;
  description: string;
  darkBadge?: boolean;
}

const beliefs: BeliefItem[] = [
  {
    step: "01",
    title: "Home, not a hostel",
    description:
      "Good beds, real food, clean spaces. The basics, done properly, every single day.",
  },
  {
    step: "02",
    title: "Community first",
    description:
      "Your neighbours are future co-founders, best friends and references. We design for that.",
    darkBadge: true,
  },
  {
    step: "03",
    title: "Always-on care",
    description:
      "Requests and repairs tracked in the app, and a team that actually picks up.",
  },
];

export default function WhatWeBelieve() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <ScrollReveal className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:space-y-10 lg:px-20">
        <Heading firstText="What we" secondText="believe." />

        <ScrollReveal stagger={0.08} delay={0.2} className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
          {beliefs.map((item) => (
            <BeliefCard key={item.step} item={item} />
          ))}
        </ScrollReveal>
      </ScrollReveal>
    </section>
  );
}

function BeliefCard({ item }: { item: BeliefItem }) {
  return (
    <article className="flex min-h-[210px] flex-col rounded-3xl border border-beige/70 bg-white p-6 sm:min-h-[230px] sm:p-8">
      {/* Hexagon Step Badge */}
      <div className="relative flex h-10 w-9 items-center justify-center">
        <svg
          viewBox="0 0 36 40"
          className="h-full w-full"
          aria-hidden="true"
        >
          <polygon
            points="18,1 35,10.5 35,29.5 18,39 1,29.5 1,10.5"
            fill={item.darkBadge ? "var(--color-black)" : "var(--color-yellow)"}
          />
        </svg>
        <span
          className={`absolute font-unbounded text-[11px] font-bold ${item.darkBadge ? "text-yellow" : "text-black"
            }`}
        >
          {item.step}
        </span>
      </div>

      <div className="mt-8 sm:mt-10">
        <h4 className="font-unbounded text-[22px] sm:text-[24px] lg:text-[26px] font-bold leading-snug text-black">
          {item.title}
        </h4>
        <p className="mt-2 text-[13px] sm:text-[15px] lg:text-[17px] leading-relaxed text-brown max-w-[16rem] sm:max-w-[20rem]">
          {item.description}
        </p>
      </div>
    </article>
  );
}
