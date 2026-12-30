import Link from "next/link";
import ScrollReveal from "../animation/ScrollReveal";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import type { FooterLinkColumn } from "@/lib/city-listing-helpers";

interface CityFooterLinksProps {
  citySlug: string;
  columns?: FooterLinkColumn[];
  cityName?: string;
}

export default function CityFooterLinks({
  citySlug,
  columns = [],
  cityName,
}: CityFooterLinksProps) {
  if (!columns || columns.length === 0) {
    return null;
  }

  const displayCity =
    cityName ||
    citySlug
      .split("-")
      .map((s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : ""))
      .join(" ");

  const gridColsClass =
    columns.length <= 2
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-3xl"
      : columns.length === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl"
        : columns.length === 4
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5";

  return (
    <section className="w-full border-t border-beige py-10 sm:py-12 lg:py-16">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:px-6 lg:px-20">
        <ScrollReveal className="space-y-3">
          <Eyebrow text={`Popular Searches · ${displayCity}`} />
          <Heading
            firstText="Student Accommodation in"
            secondText={`${displayCity}.`}
            className="max-w-4xl"
          />
          <Description
            text={`Explore verified student residences, hostels, and PGs situated near leading campuses, transport links, and key student hubs across ${displayCity}.`}
            className="max-w-2xl"
          />
        </ScrollReveal>

        <div
          className={`grid gap-x-8 gap-y-8 border-t border-beige pt-8 lg:gap-x-6 lg:gap-y-0 ${gridColsClass}`}
        >
          {columns.map((col, index) => (
            <ScrollReveal
              key={col.title}
              delay={index * 0.06}
              duration={0.55}
              className="min-w-0"
            >
              <h3 className="mb-3 border-b border-beige pb-2 font-unbounded text-sm font-bold text-black sm:text-base">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((linkItem) => (
                  <li key={`${linkItem.href}-${linkItem.label}`}>
                    <Link
                      href={linkItem.href}
                      className="block w-fit text-xs leading-relaxed text-brown transition-colors hover:text-black sm:text-sm"
                    >
                      {linkItem.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
