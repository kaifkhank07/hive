"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAssets } from "@/data/assets";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import ScrollReveal from "../animation/ScrollReveal";
import { useMasterStore } from "@/store/useMasterStore";
import { useLeadStore } from "@/store/useLeadStore";
import { getCurrentReturnPath, grantThankYouAccess } from "@/lib/thank-you";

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
  imageKey: "track1" | "track2" | "track3";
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
    imageKey: "track1",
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
    imageKey: "track2",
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
    imageKey: "track3",
  },
];

const FALLBACK_CITIES = ["Mumbai", "Noida", "Ahmedabad", "Pune", "Jalandhar"];

export default function PartnerWithUs() {
  const router = useRouter();
  const assets = useAssets();
  const { publicCities, fetchPublicCities } = useMasterStore();
  const { createPublicEnquiry } = useLeadStore();

  const [selectedKey, setSelectedKey] = useState<PartnerKey>("universities");
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [hostelCity, setHostelCity] = useState("");
  const [gender, setGender] = useState<"" | "Girls" | "Boys">("");
  const [agreed, setAgreed] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (publicCities.length === 0) {
      void fetchPublicCities();
    }
  }, [fetchPublicCities, publicCities.length]);

  const cityOptions = useMemo(() => {
    if (publicCities && publicCities.length > 0) {
      return publicCities
        .map((c) => c.name)
        .filter((n): n is string => Boolean(n));
    }
    return FALLBACK_CITIES;
  }, [publicCities]);

  const activeTrack =
    partnerTracks.find((item) => item.key === selectedKey) ?? partnerTracks[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(false);

    if (!fullName.trim()) {
      setFormError("Please enter your name.");
      return;
    }

    const phoneTrimmed = mobileNumber.trim();
    if (!phoneTrimmed) {
      setFormError("Please enter your mobile number.");
      return;
    }

    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
    if (!phoneRegex.test(phoneTrimmed)) {
      setFormError(
        phoneTrimmed.length < 7
          ? "Phone number must be at least 7 characters."
          : "Phone number contains invalid characters. Please enter numbers only."
      );
      return;
    }

    if (!hostelCity.trim()) {
      setFormError("Please select a hostel city.");
      return;
    }

    if (!gender) {
      setFormError("Please select gender (Girls or Boys).");
      return;
    }

    if (!agreed) {
      setFormError("Please agree to the terms and privacy policy.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    try {
      const res = await createPublicEnquiry({
        name: fullName.trim(),
        number: phoneTrimmed,
        email: email.trim() || undefined,
        hostelCity: hostelCity.trim(),
        gender: gender === "Girls" ? "female" : "male",
        message: `Partner Enquiry: ${activeTrack.label}`,
      });

      if (!res.success) {
        setFormError(
          res.message || "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      const submittedName = fullName.trim();
      const submittedCity = hostelCity.trim();

      setFullName("");
      setMobileNumber("");
      setEmail("");
      setHostelCity("");
      setGender("");
      setAgreed(false);
      setSubmitted(false);

      grantThankYouAccess({
        type: "enquiry",
        name: submittedName,
        city: submittedCity,
        returnTo: getCurrentReturnPath(),
      });
      router.push("/thank-you");
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20">
        {/* Top Header */}
        <ScrollReveal stagger={0.08} className="space-y-4">
          <Eyebrow text="Partner with us" />
          <Heading
            firstText="Give your property the purpose it"
            secondText="deserves."
            className="max-w-5xl"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />
        </ScrollReveal>

        {/* 3 Category Selector Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {
            partnerTracks.map((track, index) => {
              const isActive = track.key === selectedKey;
              return (
                <ScrollReveal
                  key={track.key}
                  delay={index * 0.06}
                  duration={0.55}
                  className="grid"
                >
                  <button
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
                </ScrollReveal>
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
            <ScrollReveal delay={0.15}>
              <div className="rounded-[28px] border border-beige bg-white p-5 sm:p-7">
                <h3 className="font-unbounded text-[20px] sm:text-[22px] font-bold text-black">
                  {activeTrack.formTitle}
                </h3>

                {formError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
                  >
                    {formError}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="partner-fullName"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Full Name <span className="text-black">*</span>
                    </label>
                    <input
                      id="partner-fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-mobileNumber"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Mobile Number <span className="text-black">*</span>
                    </label>
                    <input
                      id="partner-mobileNumber"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="+91"
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Email Address
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-city"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Hostel City <span className="text-black">*</span>
                    </label>
                    <select
                      id="partner-city"
                      required
                      value={hostelCity}
                      onChange={(e) => setHostelCity(e.target.value)}
                      disabled={isSubmitting}
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black outline-none focus:border-black disabled:opacity-60"
                    >
                      <option value="">Select Hostel City</option>
                      {cityOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-gender"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Gender<span className="text-black">*</span>
                    </label>
                    <select
                      id="partner-gender"
                      required
                      value={gender}
                      onChange={(e) =>
                        setGender(e.target.value as "Girls" | "Boys")
                      }
                      disabled={isSubmitting}
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black outline-none focus:border-black disabled:opacity-60"
                    >
                      <option value="">Select Girls or Boys</option>
                      <option value="Girls">Girls</option>
                      <option value="Boys">Boys</option>
                    </select>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2 text-[12px] leading-relaxed text-brown">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      disabled={isSubmitting}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-black"
                    />
                    <span>
                      I agree to the{" "}
                      <Link
                        href="/terms-and-condition"
                        className="font-medium text-black underline underline-offset-2"
                      >
                        terms
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/policy"
                        className="font-medium text-black underline underline-offset-2"
                      >
                        privacy policy
                      </Link>
                      , and to be contacted by Hive Hostels.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting || !agreed}
                    className="w-full cursor-pointer rounded-full bg-black py-3 text-[12px] font-semibold text-yellow transition-colors hover:bg-brown disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send - we'll call within 48 hours"}
                  </button>

                  {submitted && (
                    <p className="rounded-2xl bg-cream px-4 py-2.5 text-center text-[12px] font-medium text-black">
                      Enquiry received! Our Hive Hostels team will reach out to
                      you shortly.
                    </p>
                  )}
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div >
    </section >
  );
}
