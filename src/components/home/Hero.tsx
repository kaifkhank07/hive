"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import ScrollReveal from "../animation/ScrollReveal";
import RotateMotion from "../animation/RotateMotion";
import FloatMotion from "../animation/FloatMotion";
import { useAssets } from "@/data/assets";
import { useMasterStore } from "@/store/useMasterStore";

export default function Hero() {
  const router = useRouter();
  const {
    publicCities,
    isLoadingPublicCities,
    fetchPublicCities,
    publicInstitutes,
    isLoadingPublicInstitutes,
    fetchPublicInstitutes,
  } = useMasterStore();

  const [citySearch, setCitySearch] = useState("");
  const [selectedCitySlug, setSelectedCitySlug] = useState("");
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [instituteSearch, setInstituteSearch] = useState("");
  const [selectedInstituteSlug, setSelectedInstituteSlug] = useState("");
  const [isInstituteOpen, setIsInstituteOpen] = useState(false);

  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const instituteDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (publicCities.length === 0) {
      void fetchPublicCities();
    }
  }, [fetchPublicCities, publicCities.length]);

  const selectedCity = useMemo(
    () => publicCities.find((c) => c.slug === selectedCitySlug) ?? null,
    [publicCities, selectedCitySlug]
  );

  useEffect(() => {
    if (selectedCity?.id) {
      void fetchPublicInstitutes({ cityId: selectedCity.id, limit: 100 });
    } else {
      void fetchPublicInstitutes({ limit: 100 });
    }
  }, [selectedCity?.id, fetchPublicInstitutes]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(target)
      ) {
        setIsCityOpen(false);
      }
      if (
        instituteDropdownRef.current &&
        !instituteDropdownRef.current.contains(target)
      ) {
        setIsInstituteOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCities = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    if (!q) return publicCities;
    return publicCities.filter((city) => city.name.toLowerCase().includes(q));
  }, [publicCities, citySearch]);

  const filteredInstitutes = useMemo(() => {
    const q = instituteSearch.trim().toLowerCase();
    if (!q) return publicInstitutes;
    return publicInstitutes.filter((inst) =>
      inst.name.toLowerCase().includes(q)
    );
  }, [publicInstitutes, instituteSearch]);

  function handleCitySelect(nextSlug: string, nextName: string) {
    setSelectedCitySlug(nextSlug);
    setCitySearch(nextName);
    setIsCityOpen(false);
    setInstituteSearch("");
    setSelectedInstituteSlug("");
    setIsInstituteOpen(false);
  }

  function handleSelectInstitute(slug: string, name: string) {
    setSelectedInstituteSlug(slug);
    setInstituteSearch(name);
    setIsInstituteOpen(false);
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCitySlug) {
      params.set("city", selectedCitySlug);
    }
    if (selectedInstituteSlug) {
      params.set("institute", selectedInstituteSlug);
    }
    const qs = params.toString();
    router.push(qs ? `/hostel-listing?${qs}` : "/hostel-listing");
  }

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      <div className="w-full max-w-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 lg:px-12">
        {/* Left Content */}
        <ScrollReveal className="space-y-6 sm:space-y-8" stagger={0.08}>
          {/* Announcement Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-beige bg-white/80 p-1.5 pr-4">
            <span className="rounded-full bg-black px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-yellow">
              New
            </span>
            <span className="text-xs font-medium text-brown sm:text-sm">
              Admissions Open for 2026&ndash;27 | Book Your Bed Early
            </span>
          </div>

          {/* Headline */}
          <Heading
            firstText="Your space. Your"
            secondText="People."
            secondTextClassName="mt-1 inline-block rounded-xl sm:rounded-2xl bg-yellow px-4 py-1 text-black"
          />

          {/* Subtitle */}
          <Description
            text="Fully furnished hostels a short walk from Mumbai's top colleges - meals, Wi-Fi, laundry, gym and your new favourite people, all in one rent."
            className="max-w-[30rem]"
          />

          <HeroCollage className="lg:hidden" />

          {/* Room Finder Bar */}
          <form
            onSubmit={handleSearch}
            className="relative flex max-w-xl flex-col items-stretch gap-3 rounded-3xl border border-beige bg-white p-2 sm:flex-row sm:items-center sm:rounded-2xl sm:pl-6"
          >
            {/* City Search-Select Field */}
            <div
              ref={cityDropdownRef}
              className="relative flex flex-col px-3 py-1 sm:min-w-[140px] sm:px-0"
            >
              <label
                htmlFor="hero-city"
                className="text-[10px] font-semibold uppercase tracking-wider text-brown/70"
              >
                City
              </label>
              <div className="relative mt-0.5 flex items-center">
                <input
                  id="hero-city"
                  type="text"
                  role="combobox"
                  aria-expanded={isCityOpen}
                  aria-controls="hero-city-listbox"
                  aria-autocomplete="list"
                  autoComplete="off"
                  value={citySearch}
                  onFocus={() => {
                    setIsCityOpen(true);
                    setIsInstituteOpen(false);
                  }}
                  onChange={(e) => {
                    setCitySearch(e.target.value);
                    setSelectedCitySlug("");
                    setInstituteSearch("");
                    setSelectedInstituteSlug("");
                    setIsCityOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsCityOpen(false);
                    }
                  }}
                  placeholder={
                    isLoadingPublicCities && publicCities.length === 0
                      ? "Loading..."
                      : "City Name"
                  }
                  className="w-full bg-transparent pr-5 text-sm font-medium text-black placeholder:font-normal placeholder:text-brown/50 outline-none"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Toggle city options"
                  onClick={() => {
                    setIsCityOpen((prev) => !prev);
                    setIsInstituteOpen(false);
                  }}
                  className="absolute right-0 text-brown cursor-pointer"
                >
                  <svg
                    className={`h-3.5 w-3.5 transition-transform ${isCityOpen ? "rotate-180" : ""
                      }`}
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8l4 4 4-4" />
                  </svg>
                </button>
              </div>

              {isCityOpen && (
                <ul
                  id="hero-city-listbox"
                  role="listbox"
                  className="absolute left-0 right-0 top-full z-30 mt-3 max-h-56 min-w-[180px] overflow-y-auto rounded-2xl border border-beige bg-white p-1.5 shadow-lg"
                >
                  {isLoadingPublicCities && publicCities.length === 0 ? (
                    <li className="px-3 py-2 text-xs text-brown/70">
                      Loading cities...
                    </li>
                  ) : filteredCities.length === 0 ? (
                    <li className="px-3 py-2 text-xs text-brown/70">
                      {publicCities.length === 0
                        ? "No cities available"
                        : "No matching cities"}
                    </li>
                  ) : (
                    filteredCities.map((item) => {
                      const isSelected = selectedCitySlug === item.slug;
                      return (
                        <li
                          key={item.id}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              handleCitySelect(item.slug, item.name)
                            }
                            className={`w-full rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${isSelected
                              ? "bg-yellow font-semibold text-black"
                              : "text-black hover:bg-cream"
                              }`}
                          >
                            {item.name}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              )}
            </div>

            {/* Divider */}
            <div className="hidden h-8 w-px bg-beige sm:block" />

            {/* College Search-Select Field */}
            <div
              ref={instituteDropdownRef}
              className="relative flex flex-1 flex-col px-3 py-1 sm:px-0"
            >
              <label
                htmlFor="hero-college"
                className="text-[10px] font-semibold uppercase tracking-wider text-brown/70"
              >
                College
              </label>
              <div className="relative mt-0.5 flex items-center">
                <input
                  id="hero-college"
                  type="text"
                  role="combobox"
                  aria-expanded={isInstituteOpen}
                  aria-controls="hero-college-listbox"
                  aria-autocomplete="list"
                  autoComplete="off"
                  value={instituteSearch}
                  onFocus={() => setIsInstituteOpen(true)}
                  onChange={(e) => {
                    setInstituteSearch(e.target.value);
                    setSelectedInstituteSlug("");
                    setIsInstituteOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsInstituteOpen(false);
                    }
                  }}
                  placeholder={
                    isLoadingPublicInstitutes
                      ? "Loading colleges..."
                      : "NMIMS, Xavier's, KC.."
                  }
                  className="w-full bg-transparent pr-5 text-sm text-black placeholder:text-brown/50 outline-none"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Toggle college options"
                  onClick={() => setIsInstituteOpen((prev) => !prev)}
                  className="absolute right-0 text-brown cursor-pointer"
                >
                  <svg
                    className={`h-3.5 w-3.5 transition-transform ${isInstituteOpen ? "rotate-180" : ""
                      }`}
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8l4 4 4-4" />
                  </svg>
                </button>
              </div>

              {isInstituteOpen && (
                <ul
                  id="hero-college-listbox"
                  role="listbox"
                  className="absolute left-0 right-0 top-full z-30 mt-3 max-h-56 overflow-y-auto rounded-2xl border border-beige bg-white p-1.5 shadow-lg"
                >
                  {isLoadingPublicInstitutes ? (
                    <li className="px-3 py-2 text-xs text-brown/70">
                      Loading colleges...
                    </li>
                  ) : filteredInstitutes.length === 0 ? (
                    <li className="px-3 py-2 text-xs text-brown/70">
                      {publicInstitutes.length === 0
                        ? "No colleges found for this city"
                        : "No matching colleges"}
                    </li>
                  ) : (
                    filteredInstitutes.map((inst) => {
                      const isSelected = selectedInstituteSlug === inst.slug;
                      return (
                        <li
                          key={inst.id}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectInstitute(inst.slug, inst.name)
                            }
                            className={`w-full rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${isSelected
                              ? "bg-yellow font-semibold text-black"
                              : "text-black hover:bg-cream"
                              }`}
                          >
                            {inst.name}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-black px-6 py-3.5 text-sm font-semibold text-yellow transition-colors hover:bg-brown cursor-pointer"
            >
              Find my room
              <span aria-hidden="true">&rarr;</span>
            </button>
          </form>
        </ScrollReveal>

        {/* Right Collage */}
        <HeroCollage className="hidden lg:block" />
      </div>
    </section>
  );
}

function HeroCollage({ className = "" }: { className?: string }) {
  const circlePathId = useId();
  const assets = useAssets();

  return (
    <div className={`relative lg:pl-8 ${className}`}>
      {/* Outer Image Container */}
      <div className="max-w-lg mx-auto">
        <FloatMotion
          direction="up"
          distance={10}
          duration={3.2}
          className="relative z-0 w-[62%] max-w-[295px]"
        >
          <div className="-rotate-6 rounded-[26px] bg-white p-1.5">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px]">
              <Image
                src={assets.hero1}
                alt="Furnished Hive Hostels bedroom"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 62vw, 295px"
              />
            </div>
          </div>
        </FloatMotion>

        <FloatMotion
          direction="down"
          distance={10}
          duration={3.2}
          className="relative z-10 -mt-36 ml-auto w-[60%] max-w-[285px] sm:-mt-44"
        >
          <div className="rotate-3 rounded-[26px] bg-white p-1.5">
            <div className="relative aspect-[3/3.5] w-full overflow-hidden rounded-[20px]">
              <Image
                src={assets.hero2}
                alt="Hive Hostels rooftop dining lounge"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 60vw, 285px"
              />
            </div>
          </div>
        </FloatMotion>
      </div>

      {/* Bottom-left Floating Badges */}
      <div className="relative z-20 flex items-center -mt-12 sm:ml-16 lg:ml-0 sm:-mt-24">
        {/* More to Life Card */}
        <div className="relative z-10 rounded-2xl border border-beige/70 bg-white px-5 py-3.5">
          <p className="font-unbounded text-sm font-bold text-black sm:text-base">
            More to Life
          </p>
          <p className="mt-0.5 whitespace-nowrap text-xs text-brown">
            More Moments. More Memories.
          </p>
        </div>

        {/* Circular Stats Stamp */}
        <div className="-ml-8 flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-black sm:h-42 sm:w-42">
          <RotateMotion direction="right" duration={18} className="h-full w-full">
            <svg
              viewBox="0 0 140 140"
              className="h-full w-full"
              aria-label="10,000+ Students, 19 Hostels, 8 Cities"
            >
              <defs>
                <path
                  id={circlePathId}
                  d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                />
              </defs>
              <text
                fill="var(--color-yellow)"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="2"
              >
                <textPath href={`#${circlePathId}`} startOffset="0%">
                  10,000+ STUDENTS • 19 HOSTELS • 5 CITIES •
                </textPath>
              </text>
              <polygon
                points="70,51 86,60.5 86,79.5 70,89 54,79.5 54,60.5"
                fill="var(--color-yellow)"
              />
            </svg>
          </RotateMotion>
        </div>
      </div>
    </div>
  );
}
