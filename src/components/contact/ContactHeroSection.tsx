"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import ScrollReveal from "../animation/ScrollReveal";
import { info_data } from "@/data/info";
import { useMasterStore } from "@/store/useMasterStore";
import { useLeadStore } from "@/store/useLeadStore";
import { getCurrentReturnPath, grantThankYouAccess } from "@/lib/thank-you";

type InquiryTab = "Schedule a visit" | "General query";

const tabs: InquiryTab[] = ["Schedule a visit", "General query"];

const FALLBACK_CITIES = ["Mumbai", "Noida", "Ahmedabad", "Pune", "Jalandhar"];

export default function ContactHeroSection() {
  const router = useRouter();
  const { publicCities, fetchPublicCities } = useMasterStore();
  const { createPublicBookedVisit, createPublicEnquiry } = useLeadStore();

  const [activeTab, setActiveTab] = useState<InquiryTab>("Schedule a visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [wantToVisit, setWantToVisit] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [gender, setGender] = useState<"" | "Girls" | "Boys">("");
  const [message, setMessage] = useState("");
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(false);

    if (!name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }

    const phoneTrimmed = phone.trim();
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

    if (!city.trim()) {
      setFormError("Please select a hostel city.");
      return;
    }

    if (activeTab === "Schedule a visit") {
      if (!wantToVisit) {
        setFormError("Please choose your preferred visit date.");
        return;
      }
      if (!collegeName.trim()) {
        setFormError("Please enter your college or university name.");
        return;
      }
    } else if (!gender) {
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
      const res =
        activeTab === "Schedule a visit"
          ? await createPublicBookedVisit({
            name: name.trim(),
            number: phoneTrimmed,
            email: email.trim() || undefined,
            hostelCity: city.trim(),
            collegeName: collegeName.trim(),
            wantToVisit,
          })
          : await createPublicEnquiry({
            name: name.trim(),
            number: phoneTrimmed,
            email: email.trim() || undefined,
            hostelCity: city.trim(),
            gender: gender === "Girls" ? "female" : "male",
            message: message.trim() || undefined,
          });

      if (!res.success) {
        setFormError(
          res.message || "Unable to submit your request. Please try again."
        );
        return;
      }

      const submittedName = name.trim();
      const submittedCity = city.trim();
      const submittedVisitDate = wantToVisit;
      const submittedType =
        activeTab === "Schedule a visit" ? "booked-visit" : "enquiry";

      setName("");
      setPhone("");
      setEmail("");
      setCity("");
      setWantToVisit("");
      setCollegeName("");
      setGender("");
      setMessage("");
      setAgreed(false);
      setSubmitted(false);

      grantThankYouAccess({
        type: submittedType,
        name: submittedName,
        city: submittedCity,
        visitDate:
          submittedType === "booked-visit" ? submittedVisitDate : undefined,
        returnTo: getCurrentReturnPath(),
      });
      router.push("/thank-you");
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const submitLabel = isSubmitting
    ? "Submitting..."
    : activeTab === "Schedule a visit"
      ? "Book my visit"
      : "Send message";

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8 lg:gap-10">
          {/* Left Column */}
          <ScrollReveal stagger={0.08} delay={0.2} className="space-y-6">
            <div className="space-y-4">
              <Eyebrow text="Contact" />

              <h3 className="font-unbounded text-4xl font-bold leading-[1.15] tracking-tight text-black sm:text-5xl lg:text-7xl">
                Say hello{" "}
                <svg
                  className="inline-block h-8 w-8 -translate-y-1 text-yellow sm:h-12 sm:w-12"
                  viewBox="0 0 48 48"
                  fill="#FACC15"
                  stroke="#171717"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                >
                  <path d="M24 2 C26 14 34 22 46 24 C34 26 26 34 24 46 C22 34 14 26 2 24 C14 22 22 14 24 2 Z" />
                </svg>
                <br />
                to the hive.
              </h3>

              <Description
                text="Questions about rooms, prices or visits? We usually reply the same day."
                className="max-w-[28rem]"
              />
            </div>

            {/* Direct Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Call Us */}
              <Link
                href={`tel:${info_data.mobile}`}
                className="flex h-[125px] flex-col justify-between rounded-3xl bg-yellow p-5 text-black transition-opacity hover:opacity-90 sm:h-auto sm:min-h-[125px] sm:p-6"
              >
                <span className="text-[12px] sm:text-[14px] font-bold text-dark-brown">
                  Call us
                </span>
                <span className="font-unbounded text-[20px] sm:text-[22px] font-bold text-black">
                  {info_data.mobile}
                </span>
              </Link>

              {/* WhatsApp */}
              <Link
                href={`https://wa.me/${info_data.mobile}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[125px] flex-col justify-between rounded-3xl bg-dark-brown p-5 text-white transition-opacity hover:opacity-95 sm:h-auto sm:min-h-[125px] sm:p-6"
              >
                <span className="inline-flex items-center gap-2 text-[12px] sm:text-[14px] font-bold text-white/80">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  WhatsApp
                </span>
                <span className="font-unbounded text-[20px] sm:text-[22px] font-bold text-yellow">
                  Chat now
                </span>
              </Link>

              {/* Email */}
              <Link
                href={`mailto:${info_data.email}`}
                className="group flex h-[125px] items-center justify-between gap-4 rounded-3xl border border-beige bg-white p-5 transition-colors hover:border-black/40 sm:col-span-2 sm:h-auto sm:min-h-[125px] sm:p-6"
              >
                <div className="flex min-w-0 flex-col justify-between gap-3">
                  <span className="text-[12px] sm:text-[14px] font-bold text-dark-brown">
                    Email
                  </span>
                  <span className="break-all font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
                    {info_data.email}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: Contact Form */}
          <ScrollReveal delay={0.15} className="rounded-[28px] border border-beige bg-white p-5 sm:p-7 lg:p-8">
            {/* Segmented Tabs */}
            <div className="grid grid-cols-2 gap-1 rounded-full bg-cream p-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setFormError(null);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer truncate rounded-full px-2.5 py-2 text-[12px] font-semibold transition-colors sm:px-3 sm:text-[14px] ${isActive
                      ? "bg-dark-brown text-white"
                      : "text-brown hover:text-black"
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 sm:text-sm"
              >
                {formError}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Full Name <span className="text-black">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Mobile Number <span className="text-black">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="+91"
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[14px] font-semibold text-black"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Hostel City <span className="text-black">*</span>
                  </label>
                  <select
                    id="contact-city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black disabled:opacity-60"
                  >
                    <option value="">Select Hostel City</option>
                    {cityOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {activeTab === "Schedule a visit" ? (
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-[14px] font-semibold text-black"
                    >
                      Want to Visit <span className="text-black">*</span>
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={wantToVisit}
                      onChange={(e) => setWantToVisit(e.target.value)}
                      disabled={isSubmitting}
                      className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black disabled:opacity-60"
                    />
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="contact-gender"
                      className="block text-[14px] font-semibold text-black"
                    >
                      Gender <span className="text-black">*</span>
                    </label>
                    <select
                      id="contact-gender"
                      required
                      value={gender}
                      onChange={(e) =>
                        setGender(e.target.value as "Girls" | "Boys")
                      }
                      disabled={isSubmitting}
                      className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black disabled:opacity-60"
                    >
                      <option value="">Select Girls or Boys</option>
                      <option value="Girls">Girls</option>
                      <option value="Boys">Boys</option>
                    </select>
                  </div>
                )}
              </div>

              {activeTab === "Schedule a visit" ? (
                <div>
                  <label
                    htmlFor="contact-college"
                    className="block text-[14px] font-semibold text-black"
                  >
                    College <span className="text-black">*</span>
                  </label>
                  <input
                    id="contact-college"
                    type="text"
                    required
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="e.g. NMIMS, Mithibai, etc."
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="College, move-in month, anything else"
                    className="mt-1.5 w-full resize-none rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                  />
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-brown">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  disabled={isSubmitting}
                  className="h-3.5 w-3.5 accent-black"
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
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting || !agreed}
                className="w-full cursor-pointer rounded-full bg-yellow py-3 text-[14px] font-bold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitLabel}
              </button>

              {submitted && (
                <p className="rounded-2xl bg-cream px-4 py-2.5 text-center text-[14px] font-medium text-black">
                  Thanks! Our team will reach out to you shortly.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
