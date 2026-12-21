"use client";

import Link from "next/link";
import { useState } from "react";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";

type InquiryTab = "Schedule a visit" | "Request a callback" | "General query";

const tabs: InquiryTab[] = [
  "Schedule a visit",
  "Request a callback",
  "General query",
];

const cities = ["Mumbai", "Ahmedabad", "Noida", "Pune", "Jalandhar"];
const roles = ["Student", "Parent", "Working Professional"];

export default function ContactHeroSection() {
  const [activeTab, setActiveTab] = useState<InquiryTab>("Schedule a visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [role, setRole] = useState("Student");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const submitLabel =
    activeTab === "Schedule a visit"
      ? "Book my visit"
      : activeTab === "Request a callback"
        ? "Request a callback"
        : "Send message";

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8 lg:gap-10">
          {/* Left Column */}
          <div className="space-y-6">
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
                href="tel:8238482384"
                className="flex h-[125px] flex-col justify-between rounded-3xl bg-yellow p-5 text-black transition-opacity hover:opacity-90 sm:h-auto sm:min-h-[125px] sm:p-6"
              >
                <span className="text-[12px] sm:text-[14px] font-bold text-dark-brown">
                  Call us
                </span>
                <span className="font-unbounded text-[20px] sm:text-[22px] font-bold text-black">
                  82384 82384
                </span>
              </Link>

              {/* WhatsApp */}
              <Link
                href="https://wa.me/918238482384"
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
                href="mailto:hello@thehivehostels.com"
                className="group flex h-[125px] items-center justify-between gap-4 rounded-3xl border border-beige bg-white p-5 transition-colors hover:border-black/40 sm:col-span-2 sm:h-auto sm:min-h-[125px] sm:p-6"
              >
                <div className="flex min-w-0 flex-col justify-between gap-3">
                  <span className="text-[12px] sm:text-[14px] font-bold text-dark-brown">
                    Email
                  </span>
                  <span className="break-all font-unbounded text-[16px] sm:text-[22px] font-bold text-black">
                    hello@thehivehostels.com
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
          </div>

          {/* Right Column: Contact Form */}
          <div className="rounded-[28px] border border-beige bg-white p-5 sm:p-7 lg:p-8">
            {/* Segmented Tabs */}
            <div className="grid grid-cols-3 gap-1 rounded-full bg-cream p-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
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

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[14px] font-semibold text-black"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-[14px] font-semibold text-black"
                  >
                    City
                  </label>
                  <select
                    id="contact-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black"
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
                    htmlFor="contact-role"
                    className="block text-[14px] font-semibold text-black"
                  >
                    I am a
                  </label>
                  <select
                    id="contact-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black"
                  >
                    {roles.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-date"
                  className="block text-[14px] font-semibold text-black"
                >
                  Preferred date
                </label>
                <input
                  id="contact-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black outline-none focus:border-black"
                />
              </div>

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
                  placeholder="College, move-in month, anything else"
                  className="mt-1.5 w-full resize-none rounded-xl border border-beige bg-ivory px-3.5 py-2.5 text-[14px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-brown">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-3.5 w-3.5 accent-black"
                />
                <span>I agree to the terms and privacy policy.</span>
              </label>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-yellow py-3 text-[14px] font-bold text-black transition-opacity hover:opacity-90"
              >
                {submitLabel}
              </button>

              {submitted && (
                <p className="rounded-2xl bg-cream px-4 py-2.5 text-center text-[14px] font-medium text-black">
                  Thanks! Our team will reach out to you shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
