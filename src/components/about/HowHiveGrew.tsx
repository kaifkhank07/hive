import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

const milestones = [
  {
    year: "2019",
    description: "The Hive Hostels began 2019 with one property with 130 beds.",
  },
  {
    year: "2020",
    description:
      "Despite the challenges of COVID-19, the Hive expanded its portfolio to 1000+ beds across 5+ cities.",
  },
  {
    year: "2023",
    description:
      "Continued growth by expanding in metro cities, strengthening our presence in student housing sector.",
  },
  {
    year: "2024",
    description:
      "Launched Aurus luxury student residences in Mumbai with 250+ beds in the park.",
  },
  {
    year: "2025",
    description:
      "Expanded Aurus by 4 properties with 1100+ beds with occupancy rate of 90%.",
  },
];

export default function HowHiveGrew() {
  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">

      <ScrollReveal className="max-w-width mx-auto rounded-[32px] bg-dark-brown text-white px-6 sm:px-8 lg:px-16 py-10 sm:py-12 lg:py-16 space-y-6 sm:space-y-8 lg:space-y-10">
        <Heading
          firstText="How the hive"
          secondText="grew."
          className="text-white"
        />

        {/* Timeline */}
        <div className="relative mt-8 sm:mt-10">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-0 left-0 hidden h-px bg-white/15 lg:block"
          />

          <ScrollReveal stagger={0.08} delay={0.2} className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {milestones.map((item) => (
              <div key={item.year} className="relative">
                {/* Hexagon Marker */}
                <svg
                  viewBox="0 0 28 32"
                  className="relative z-10 h-7 w-6"
                  aria-hidden="true"
                >
                  <polygon
                    points="14,1 27,8.5 27,23.5 14,31 1,23.5 1,8.5"
                    fill="var(--color-yellow)"
                  />
                </svg>

                <p className="mt-4 font-unbounded text-[28px] sm:text-[34px] font-bold text-yellow">
                  {item.year}
                </p>
                <p className="mt-2 text-[13px] sm:text-[15px] lg:text-[17px] leading-relaxed text-white/75 sm:max-w-[12rem]">
                  {item.description}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </section >
  );
}
