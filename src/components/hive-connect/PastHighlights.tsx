import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

interface HighlightEvent {
  day: string;
  month: string;
  title: string;
  description: string;
  year: string;
}

const highlights: HighlightEvent[] = [
  {
    day: "18",
    month: "MAR",
    title: "The Big Holi Festival",
    description: "Colours, music and the whole tribe on the terrace.",
    year: "2025",
  },
  {
    day: "31",
    month: "MAR",
    title: "The Yellow Diary Live",
    description: "A flagship night at home.",
    year: "2025",
  },
  {
    day: "07",
    month: "APR",
    title: "Swatantra Live Concert",
    description: "An evening of live music for residents.",
    year: "2025",
  },
];

export default function PastHighlights() {
  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto rounded-[32px] bg-dark-brown px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-16 lg:py-16 space-y-6 sm:space-y-8">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Heading firstText="Past highlights." className="text-white" />
          <p className="text-xs text-white/60 sm:text-sm">
            Upcoming events are announced in the app first.
          </p>
        </ScrollReveal>

        {/* Event Rows */}
        <ScrollReveal
          stagger={0.08}
          className="divide-y divide-white/15 border-t border-white/15"
        >
          {highlights.map((event) => (
            <div
              key={event.title}
              className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6"
            >
              <div className="flex flex-col sm:flex-row lg:items-center gap-4 sm:gap-6">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full bg-yellow text-black sm:h-14 sm:w-14">
                  <span className="font-unbounded text-sm sm:text-base font-bold leading-none ">
                    {event.day}
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider">
                    {event.month}
                  </span>
                </div>

                <div>
                  <h3 className="font-unbounded text-base sm:text-lg font-bold text-white">
                    {event.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-white/65">
                    {event.description}
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-white/25 px-3.5 py-1 text-xs font-medium text-white/75">
                {event.year}
              </span>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
