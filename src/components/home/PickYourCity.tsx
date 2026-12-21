import Link from "next/link";
import Heading from "../utils/Heading";
import Description from "../utils/Description";

interface City {
  name: string;
  stats: string;
  href: string;
}

const cities: City[] = [
  { name: "Mumbai", stats: "14 hostels", href: "#hostels" },
  { name: "Ahmedabad", stats: "3 hostels", href: "#hostels" },
  { name: "Noida", stats: "2 hostels", href: "#hostels" },
  { name: "Pune", stats: "Opening soon", href: "#hostels" },
  { name: "Jalandhar", stats: "Opening soon", href: "#hostels" },
];

export default function PickYourCity() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 sm:space-y-8 lg:space-y-10">
        {/* Header Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            firstText="Pick your"
            secondText="city."
          />

          <Description
            text="19 hostels &middot; 5 cities &middot; more on the way"
            className="max-w-[20rem]"
          />
        </div>

        {/* City List */}
        <div className="border-t border-black/75">
          {cities.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group flex items-center justify-between border-b border-black/75 py-5 transition-colors hover:bg-cream/50 sm:py-6"
            >
              {/* Index & City Name */}
              <div className="flex items-baseline gap-4 sm:gap-8">
                <span className="hidden sm:block text-md font-medium tabular-nums text-brown/70">
                  0{index + 1}
                </span>
                <span className="font-unbounded text-2xl font-bold tracking-tight text-black transition-transform duration-200 group-hover:translate-x-2 sm:text-4xl lg:text-[42px]">
                  {item.name}
                </span>
              </div>

              {/* Stats Pill & Arrow */}
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="whitespace-nowrap rounded-full border border-black/40 px-3.5 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium text-black transition-colors group-hover:border-yellow group-hover:bg-yellow">
                  {item.stats}
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg sm:text-xl text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
