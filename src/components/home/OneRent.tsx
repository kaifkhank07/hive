import Heading from "../utils/Heading";
import { useAssets } from "@/data/assets";
import ScrollReveal from "../animation/ScrollReveal";
import AnimatedImage from "../animation/AnimatedImage";

export default function OneRent() {
  const assets = useAssets();

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:space-y-10 lg:px-20">
        {/* Header */}
        <Heading
          firstText="One rent."
          secondText="Zero adulting."
          className="max-w-[40rem]"
          secondTextClassName="text-yellow"
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-2 auto-rows-[150px] gap-3 sm:auto-rows-[180px] sm:gap-5 lg:auto-rows-auto lg:grid-cols-4 lg:grid-rows-[220px_220px_220px]">
          {/* Large Meal Card */}
          <div className="relative col-span-2 row-span-2 w-full overflow-hidden rounded-3xl bg-beige/40 lg:aspect-auto lg:h-full">
            <AnimatedImage
              delay={0.4}
              src={assets.rent1}
              alt="Meals, sorted"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-3.5 rounded-2xl bg-white px-4 py-3 mx-4 sm:right-auto sm:max-w-full">
              <h4 className="font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
                Meals, sorted
              </h4>
              <p className="mt-1 text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-brown">
                Home-style food daily plus rooftop dining at select hostels.
              </p>
            </div>
          </div>

          {/* High-speed Wi-Fi */}
          <div className="flex min-h-0 flex-col justify-between rounded-3xl bg-dark-brown p-3.5 text-white sm:p-5">
            <svg
              className="h-5 w-5 text-yellow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M1.42 9a16 16 0 0 1 21.16 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>

            <div>
              <h4 className="font-unbounded text-[16px] sm:text-[22px] font-bold text-white">
                High-speed Wi-Fi
              </h4>
              <p className="mt-1 text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-white/75">
                Lectures, assignments, binge nights.
              </p>
            </div>
          </div>

          {/* In-house gym */}
          <div className="flex min-h-0 flex-col justify-between rounded-3xl bg-yellow p-3.5 text-black sm:p-5">
            <svg
              className="h-5 w-5 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 6.5v11" />
              <path d="M17.5 6.5v11" />
              <path d="M3 9v6" />
              <path d="M21 9v6" />
              <path d="M6.5 12h11" />
            </svg>

            <div>
              <h4 className="font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
                In-house gym
              </h4>
              <p className="mt-1 text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-brown">
                No membership, no commute.
              </p>
            </div>
          </div>

          {/* Chill zone */}
          <div className="relative col-span-2 min-h-0 w-full overflow-hidden rounded-3xl bg-beige/40 lg:aspect-auto">
            <AnimatedImage
              delay={0.4}
              src={assets.rent2}
              alt="Chill zone foosball and table tennis"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-[14px] font-unbounded font-medium text-black sm:px-4 sm:text-[17px]">
              Chill zone &middot; foosball &amp; table tennis
            </span>
          </div>

          {/* Laundry */}
          <div className="flex min-h-0 flex-col justify-between rounded-3xl border border-beige bg-white p-3.5 sm:p-5">
            <h4 className="font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
              Laundry
            </h4>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-brown">
              Washing handled. Weekends stay free.
            </p>
          </div>

          {/* Fully furnished */}
          <div className="flex min-h-0 flex-col justify-between rounded-3xl border border-beige bg-white p-3.5 sm:p-5">
            <h4 className="font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
              Fully furnished
            </h4>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] leading-relaxed text-brown">
              Bring clothes. We&apos;ve got the rest.
            </p>
          </div>

          {/* Open-air hangouts */}
          <div className="relative col-span-2 min-h-0 w-full overflow-hidden rounded-3xl bg-beige/40 lg:aspect-auto">
            <AnimatedImage
              delay={0.4}
              src={assets.rent3}
              alt="Open-air hangouts"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-[14px] font-unbounded font-medium text-black sm:px-4 sm:text-[17px]">
              Open-air hangouts
            </span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
