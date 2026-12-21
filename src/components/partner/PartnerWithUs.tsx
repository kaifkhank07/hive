"use client";

import Image from "next/image";
import { useState } from "react";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import Description from "../utils/Description";

type PartnerKey = "universities" | "landlords" | "vendors";

interface PartnerTrack {
  key: PartnerKey;
  step: string;
  label: string;
  cardSubtitle: string;
  headline: string;
  description: string;
  formTitle: string;
  orgLabel: string;
  orgPlaceholder: string;
  benefits: { title: string; detail: string }[];
  imageKey: "day1" | "hostel1" | "rent3";
}

const partnerTracks: PartnerTrack[] = [
  {
    key: "universities",
    step: "01",
    label: "Universities",
    cardSubtitle: "A reliable hostel partner for your students",
    headline: "Give your university a hostel partner it can rely on.",
    description:
      "Flexible, student-first housing near your campus — with the amenities today's students expect and a team that takes care of the day-to-day.",
    formTitle: "Talk to our university team",
    orgLabel: "University / institute",
    orgPlaceholder: "Your college or university",
    benefits: [
      {
        title: "Hygienic, housekept rooms",
        detail: "Regular housekeeping and clear safety rules.",
      },
      {
        title: "Nourishing food",
        detail: "Meals included in every stay.",
      },
      {
        title: "Gym, laundry, parking",
        detail: "Everyday essentials, on site.",
      },
      {
        title: "Hive Connect access",
        detail: "Mentors, events and workshops for your students.",
      },
    ],
    imageKey: "day1",
  },
  {
    key: "landlords",
    step: "02",
    label: "Landlords",
    cardSubtitle: "Turn your building into student housing",
    headline: "Turn your property into steady, hassle-free income.",
    description:
      "We lease, furnish, operate and maintain student residences end-to-end — with long-term agreements and predictable returns.",
    formTitle: "Talk to our real estate team",
    orgLabel: "Property locality",
    orgPlaceholder: "Area, beds or carpet area",
    benefits: [
      {
        title: "Long-term lease",
        detail: "Reliable monthly payouts without tenant churn.",
      },
      {
        title: "End-to-end fitout",
        detail: "Design, furnishing and branding handled by Hive.",
      },
      {
        title: "24/7 operations",
        detail: "On-ground wardens, security and maintenance.",
      },
      {
        title: "Zero vacancy stress",
        detail: "Backed by 24+ partner colleges across 5 cities.",
      },
    ],
    imageKey: "hostel1",
  },
  {
    key: "vendors",
    step: "03",
    label: "Vendors",
    cardSubtitle: "Supply the Hives across 5 cities",
    headline: "Grow alongside 19+ student residences across India.",
    description:
      "From catering and laundry to interiors, IT and facility services — partner with a fast-growing student housing network.",
    formTitle: "Talk to our procurement team",
    orgLabel: "Company / service",
    orgPlaceholder: "Category & company name",
    benefits: [
      {
        title: "Multi-city scale",
        detail: "Serve properties across Mumbai, Ahmedabad & Noida.",
      },
      {
        title: "Transparent billing",
        detail: "Clear SLAs and timely monthly settlements.",
      },
      {
        title: "Year-round demand",
        detail: "Consistent volume across academic calendars.",
      },
      {
        title: "Long-term contracts",
        detail: "Grow as new Hive & Aurus chapters launch.",
      },
    ],
    imageKey: "rent3",
  },
];

const cities = ["Mumbai", "Ahmedabad", "Noida", "Pune", "Jalandhar"];

export default function PartnerWithUs() {
  const assets = useAssets();
  const [selectedKey, setSelectedKey] = useState<PartnerKey>("universities");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeTrack =
    partnerTracks.find((item) => item.key === selectedKey) ?? partnerTracks[0];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20">
        {/* Top Header */}
        <div className="space-y-4">
          <Eyebrow text="Partner with us" />
          <Heading
            firstText="Give your property the purpose it"
            secondText="deserves."
            className="max-w-5xl"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />
        </div>

        {/* 3 Category Selector Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {partnerTracks.map((track) => {
            const isActive = track.key === selectedKey;
            return (
              <button
                key={track.key}
                type="button"
                onClick={() => {
                  setSelectedKey(track.key);
                  setSubmitted(false);
                }}
                className={`flex min-h-[120px] cursor-pointer flex-col justify-between rounded-3xl border p-5 text-left transition-colors sm:p-6 ${isActive
                  ? "border-1.5 border-black bg-yellow text-black"
                  : "border-1.5 border-beige bg-white text-black hover:border-black/40"
                  }`}
              >
                <span className="text-[12px] sm:text-[14px] font-semibold text-black/65">
                  {track.step}
                </span>
                <div className="mt-6 sm:mt-8">
                  <p className="font-unbounded text-[20px] sm:text-[22px] font-bold text-black">
                    {track.label}
                  </p>
                  <p className="mt-0.5 text-[14px] sm:text-[16px] text-black/75">
                    {track.cardSubtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-10">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-3">
              <h2 className="font-unbounded text-[32px] font-bold leading-snug text-black sm:text-[36px] lg:text-[46px] max-w-[20rem] sm:max-w-full">
                {activeTrack.headline}
              </h2>
              <Description
                text={activeTrack.description}
                className="max-w-[40rem]"
              />
            </div>

            {/* 4 Benefit Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeTrack.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-3 rounded-2xl border border-beige bg-white p-4"
                >
                  <svg
                    viewBox="0 0 24 28"
                    className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
                    aria-hidden="true"
                  >
                    <polygon
                      points="12,1 23,7.5 23,20.5 12,27 1,20.5 1,7.5"
                      fill="var(--color-yellow)"
                    />
                  </svg>

                  <div className="mt-1 sm:mt-2 min-w-0 space-y-2">
                    <h3 className="font-unbounded text-[15px] font-bold leading-snug text-black sm:text-[17px]">
                      {benefit.title}
                    </h3>

                    <p className="text-[14px] sm:text-[16px] leading-relaxed text-brown">
                      {benefit.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Photo */}
            <div className="relative aspect-[16/8.5] min-h-[200px] w-full overflow-hidden rounded-3xl bg-beige/40">
              <Image
                src={assets[activeTrack.imageKey]}
                alt={activeTrack.label}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[28px] border border-beige bg-white p-5 sm:p-7">
              <h3 className="font-unbounded text-[20px] sm:text-[22px] font-bold text-black">
                {activeTrack.formTitle}
              </h3>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-[12px] font-semibold text-black"
                  >
                    Your name
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-org"
                    className="block text-[12px] font-semibold text-black"
                  >
                    {activeTrack.orgLabel}
                  </label>
                  <input
                    id="partner-org"
                    type="text"
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={activeTrack.orgPlaceholder}
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-city"
                    className="block text-[12px] font-semibold text-black"
                  >
                    City
                  </label>
                  <select
                    id="partner-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  >
                    {cities.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="partner-phone"
                    className="block text-[12px] font-semibold text-black"
                  >
                    Phone
                  </label>
                  <input
                    id="partner-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-notes"
                    className="block text-[12px] font-semibold text-black"
                  >
                    Anything we should know?
                  </label>
                  <textarea
                    id="partner-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share a quick note"
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-black py-3 text-[12px] font-semibold text-yellow transition-colors hover:bg-brown"
                >
                  Send &mdash; we&apos;ll call within 48 hours
                </button>

                {submitted && (
                  <p className="rounded-2xl bg-cream px-4 py-2.5 text-center text-[12px] font-medium text-black">
                    Thanks! Our partnerships team will reach out within 48
                    hours.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
