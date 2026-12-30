"use client";

import { useEffect } from "react";
import { info_data } from "@/data/info";
import { useMasterStore } from "@/store/useMasterStore";
import Link from "next/link";
import ScrollReveal from "../animation/ScrollReveal";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "All Hostels", href: "/hostel-listing" },
      { label: "Testimonials", href: "/testimonial" },
      { label: "Gallery", href: "/gallery" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Site Map", href: "/sitemap" },
    ],
  },
  {
    title: "Hive",
    links: [
      { label: "Hive Luxe", href: "/hive-lux" },
      { label: "Hive Connect", href: "/hive-connect" },
      { label: "Careers", href: "/career" },
      { label: "Partner with Us", href: "/partner-with-us" },
      { label: "Investors", href: "/investor-relation" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "Terms & Condition", href: "/terms-and-condition" },
      { label: "Privacy Policy", href: "/policy" },
      { label: "Refund Policy", href: "/refund" },
    ],
  },
];

const bottomLinks = [
  { label: "Terms", href: "/terms-and-condition" },
  { label: "Privacy", href: "/policy" },
  { label: "Refunds", href: "/refund" },
];

export default function Footer() {
  const {
    publicCities,
    isLoadingPublicCities,
    publicCitiesError,
    fetchPublicCities,
  } = useMasterStore();

  useEffect(() => {
    if (publicCities.length === 0) {
      fetchPublicCities();
    }
  }, [fetchPublicCities, publicCities.length]);

  return (
    <footer className="mt-6 sm:mt-8 lg:mt-14 w-full rounded-t-[32px] bg-dark-brown text-white sm:rounded-t-[40px]">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto px-6 pt-12 pb-6 sm:px-10 sm:pt-16 lg:px-20 space-y-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Contact Column */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-unbounded text-2xl font-bold leading-snug text-white sm:text-3xl">
              Moving to a new city?{" "}
              <span className="text-yellow">We&apos;ll save you a room.</span>
            </h2>

            <div className="flex flex-col items-start gap-3">
              <Link
                href={`tel:+91${info_data.mobile}`}
                className="inline-flex items-center justify-center rounded-full bg-yellow px-6 py-3 text-xs font-bold text-black transition-opacity hover:opacity-90 sm:text-sm"
              >
                Call {info_data.mobile}
              </Link>
              <Link
                href={`mailto:${info_data.email}`}
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-xs font-medium text-white transition-colors hover:border-yellow hover:text-yellow sm:text-sm"
              >
                {info_data.email}
              </Link>
            </div>

            <Link
              href={info_data.location}
              className="max-w-xs text-[12px] sm:text-[14px] leading-relaxed text-white/55">
              {info_data.address}
            </Link>
          </div>

          {/* Right Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.title} className="space-y-3 sm:space-y-4">
                <h3 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-widest text-yellow">
                  {column.title}
                </h3>
                <ul className="space-y-0.5 sm:space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-white/80 transition-colors hover:text-yellow sm:text-[15px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-widest text-yellow">
                PG By City
              </h3>
              <ul className="space-y-0.5 sm:space-y-2.5">
                {isLoadingPublicCities && publicCities.length === 0 ? (
                  Array.from({ length: 4 }).map((_, idx) => (
                    <li
                      key={idx}
                      className="h-4 w-24 animate-pulse rounded bg-white/15"
                    />
                  ))
                ) : publicCitiesError && publicCities.length === 0 ? (
                  <li className="text-[13px] text-white/50 sm:text-[15px]">
                    Unable to load cities
                  </li>
                ) : publicCities.length === 0 ? (
                  <li className="text-[13px] text-white/50 sm:text-[15px]">
                    Coming soon
                  </li>
                ) : (
                  publicCities.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={`/pg-listing/${encodeURIComponent(link.slug)}`}
                        className="text-[13px] text-white/80 transition-colors hover:text-yellow sm:text-[15px] capitalize"
                      >
                        PG in {link.name}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="select-none overflow-hidden pt-2">
          <p className="whitespace-nowrap text-center font-unbounded text-[16vw] font-bold leading-[0.88] tracking-tight text-yellow sm:text-[14vw] lg:text-[clamp(100px,13vw,185px)]">
            the hive
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-5 text-[12px] sm:text-[14px] text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 Colstay Private Limited &middot; CIN {info_data.cin}
          </p>

          <ul className="flex flex-wrap items-center gap-4 sm:gap-5">
            {info_data.social.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  target="_blank"
                  className="transition-colors hover:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {bottomLinks.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {info_data.family && info_data.family.length > 0 && (
              <li>
                <Link
                  href={info_data?.family[0].href}
                  target="_blank"
                  className="transition-colors hover:text-white"
                >
                  {info_data?.family[0]?.name} <span className="mt-2">↗</span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </ScrollReveal>
    </footer>
  );
}
