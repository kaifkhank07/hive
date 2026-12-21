"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HostelItem } from "@/data/hostels";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Heading from "../utils/Heading";
import HostelGalleryModal from "./HostelGalleryModal";

const allAmenities = [
  "High-speed Wi-Fi",
  "Housekeeping",
  "Laundry",
  "Vending machine",
  "Meals included",
  "Work station",
  "CCTV 24x7",
  "Warden on call",
  "Rooftop dining",
  "Gym",
  "Entertainment area",
  "Biometric security",
  "Air conditioning",
];

const roomFeatures = [
  "Hot water",
  "Furnished beds",
  "Ceiling fan",
  "Sliding window",
  "Clean bathroom",
  "Study table/chair",
  "Spacious cupboard",
];

const popularColleges = [
  "St. Xavier's College Mumbai",
  "HR College of Commerce",
  "Raheja School of Architecture",
  "Jai Hind College",
  "Government Law College",
  "Sydenham College",
  "Wilson College",
  "Sophia College",
  "Mukesh Patel College",
  "NM College",
  "UPG College",
  "Mithibai College",
  "KC College",
  "ISME",
  "IED",
];

const faqs = [
  {
    question: "What's included in the rent?",
    answer:
      "Your monthly rent covers your furnished bed and cupboard, daily home-style meals, high-speed Wi-Fi, laundry, regular housekeeping, and access to common spaces and the gym.",
  },
  {
    question: "Can I reserve a bed before visiting?",
    answer:
      "Yes, you can schedule a physical or video tour first, or hold a bed with a refundable booking token while finalizing your college admission.",
  },
  {
    question: "How do I pay rent and deposit?",
    answer:
      "All rent and security deposit payments are handled digitally through the Hive Hostels app with instant downloadable receipts.",
  },
  {
    question: "House rules and contract terms",
    answer:
      "We keep house rules simple and student-friendly: 24/7 biometric access, quiet hours during exams, and transparent academic-year agreements.",
  },
];

export default function HostelDetail({ hostel }: { hostel: HostelItem }) {
  const [inquiryTab, setInquiryTab] = useState<"visit" | "callback">("visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Student");
  const [moveIn, setMoveIn] = useState("Immediate");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  function openGalleryAt(index: number) {
    setGalleryIndex(index);
    setGalleryOpen(true);
  }

  const galleryImages = [
    hostel.image,
    "/Images/image-03.png",
    "/Images/image-01.jpg",
    "/Images/image-02.jpg",
    "/Images/image-06.png",
  ];

  function handleInquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const mapsQuery = encodeURIComponent(`${hostel.name}, ${hostel.location}`);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20">
        {/* Top Breadcrumb & Title */}
        <div className="space-y-4">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Hostels", href: "/hostels" },
              { label: hostel.city, href: "/hostels" },
              { label: hostel.name },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="rounded-full bg-black px-3 py-1 text-[11px] font-bold text-yellow">
              {hostel.gender}
            </span>
            {hostel.soldOut ? (
              <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-brown">
                Sold out &middot; join waitlist
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                Beds available
              </span>
            )}
          </div>

          <Heading firstText={hostel.name} />
          <Description text={`${hostel.location} · ${hostel.nearby}`} />
        </div>

        {/* 5-Photo Bento Gallery */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Main Left Photo */}
          <button
            type="button"
            onClick={() => openGalleryAt(0)}
            className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-3xl bg-beige/40 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
          >
            <Image
              src={galleryImages[0]}
              alt={hostel.name}
              fill
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </button>

          {/* Right 2x2 Grid */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {galleryImages.slice(1).map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-beige/40 sm:rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => openGalleryAt(index + 1)}
                  className="relative h-full w-full cursor-pointer"
                  aria-label={`Open ${hostel.name} photo ${index + 2}`}
                >
                  <Image
                    src={src}
                    alt={`${hostel.name} view ${index + 2}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </button>

                {index === 3 && (
                  <button
                    type="button"
                    onClick={() => openGalleryAt(0)}
                    className="absolute right-3 bottom-3 z-10 cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-black shadow-md transition-colors hover:bg-yellow"
                  >
                    View all {galleryImages.length} photos
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Details */}
          <div className="space-y-10 lg:col-span-8">
            {/* 4 Quick Stat Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-beige bg-white p-4">
                <p className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                  {hostel.priceLabel}
                </p>
                <p className="mt-0.5 text-[12px] text-brown/75">
                  Starting / month
                </p>
              </div>
              <div className="rounded-2xl border border-beige bg-white p-4">
                <p className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                  {hostel.gender}
                </p>
                <p className="mt-0.5 text-[12px] text-brown/75">Stay type</p>
              </div>
              <div className="rounded-2xl border border-beige bg-white p-4">
                <p className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                  {hostel.colleges.length}
                </p>
                <p className="mt-0.5 text-[12px] text-brown/75">
                  Colleges nearby
                </p>
              </div>
              <div className="rounded-2xl border border-beige bg-white p-4">
                <p className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                  {allAmenities.length}
                </p>
                <p className="mt-0.5 text-[12px] text-brown/75">Amenities</p>
              </div>
            </div>

            {/* About */}
            <div className="space-y-2.5">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                About {hostel.name}
              </h2>
              <p className="text-[16px] sm:text-[18px] leading-relaxed text-brown">
                Built to cater to all everyday student needs and necessities,{" "}
                {hostel.name} in {hostel.location} brings together comfortable
                furnished rooms, freshly cooked daily meals, high-speed Wi-Fi,
                housekeeping and a lively student community &mdash; all in one
                transparent monthly rent.
              </p>
            </div>

            {/* Room Types */}
            <div className="space-y-2">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                Room types
              </h2>
              <p className="text-[15px] sm:text-[17px] text-brown">
                {hostel.roomTypes.join(", ")} room types &mdash; our team shares
                current availability and prices on a call.
              </p>
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                Amenities
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {allAmenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-2xl border border-beige bg-white px-3.5 py-2.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow text-[11px] font-bold text-black">
                      &#10003;
                    </span>
                    <span className="text-[12px] sm:text-[14px] font-medium text-black">
                      {amenity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* In Your Room */}
            <div className="space-y-4">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                In your room
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {roomFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 rounded-2xl border border-beige bg-white px-3.5 py-2.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow text-[11px] font-bold text-black">
                      &#9733;
                    </span>
                    <span className="text-[12px] sm:text-[14px] font-medium text-black">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Colleges Nearby */}
            <div className="space-y-4">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                Colleges nearby
              </h2>
              <div className="divide-y divide-beige border-y border-beige">
                {hostel.colleges.map((college, index) => (
                  <div
                    key={college}
                    className="flex items-center justify-between py-3 text-[17px]"
                  >
                    <span className="font-semibold text-black">{college}</span>
                    <span className="text-[15px] text-brown/75">
                      0.{index + 3} km
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-[15px] sm:text-[17px] font-semibold text-black">
                  Also popular with students of
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {popularColleges.map((college) => (
                    <span
                      key={college}
                      className="rounded-full border border-beige bg-white px-3 py-1 text-[13px] text-brown"
                    >
                      {college}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                Location
              </h2>
              <p className="text-[15px] sm:text-[17px] text-brown">
                {hostel.location} &middot; Walking distance to major colleges
                and transit hubs.
              </p>

              <div className="h-[260px] w-full overflow-hidden rounded-3xl border border-beige bg-beige/40 sm:h-[300px]">
                <iframe
                  title={`${hostel.name} Location Map`}
                  src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  className="block h-full w-full border-0"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <Link
                href={`https://maps.google.com/?q=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black"
              >
                Open in Google Maps
                <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>

            {/* Good to Know (FAQ) */}
            <div className="space-y-4">
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                Good to know
              </h2>
              <div className="divide-y divide-beige border-y border-beige">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span className="font-unbounded text-sm font-bold text-black sm:text-base">
                          {faq.question}
                        </span>
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-bold text-black">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pr-8 text-xs leading-relaxed text-brown sm:text-sm">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="rounded-[28px] border border-beige bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[12px] font-medium text-brown/75">
                Starting at
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-unbounded text-[28px] sm:text-[36px] font-bold text-black">
                  {hostel.priceLabel}
                </span>
                <span className="text-[12px] text-brown">/ month</span>
              </div>
              <p className="mt-1 text-[12px] text-brown/75">
                Incl. Wi-Fi, meals &amp; laundry
              </p>

              {/* Inquiry Tabs */}
              <div className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-cream p-1">
                <button
                  type="button"
                  onClick={() => {
                    setInquiryTab("visit");
                    setSubmitted(false);
                  }}
                  className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-colors ${inquiryTab === "visit"
                    ? "bg-dark-brown text-white"
                    : "text-brown hover:text-black"
                    }`}
                >
                  Schedule a visit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInquiryTab("callback");
                    setSubmitted(false);
                  }}
                  className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-colors ${inquiryTab === "callback"
                    ? "bg-dark-brown text-white"
                    : "text-brown hover:text-black"
                    }`}
                >
                  Request callback
                </button>
              </div>

              <form onSubmit={handleInquirySubmit} className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="hostel-name"
                    className="block text-[12px] font-semibold text-black"
                  >
                    Name
                  </label>
                  <input
                    id="hostel-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hostel-phone"
                    className="block text-[12px] font-semibold text-black"
                  >
                    Phone
                  </label>
                  <input
                    id="hostel-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="hostel-role"
                      className="block text-[12px] font-semibold text-black"
                    >
                      I am a
                    </label>
                    <select
                      id="hostel-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3 py-2 text-[12px] text-black outline-none focus:border-black"
                    >
                      <option value="Student">Student</option>
                      <option value="Parent">Parent</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hostel-movein"
                      className="block text-[11px] font-semibold text-black"
                    >
                      Move-in
                    </label>
                    <select
                      id="hostel-movein"
                      value={moveIn}
                      onChange={(e) => setMoveIn(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3 py-2 text-xs text-black outline-none focus:border-black"
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="Next month">Next month</option>
                      <option value="Academic year">Academic year</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full cursor-pointer rounded-full bg-black py-3 text-xs font-semibold text-yellow transition-colors hover:bg-brown"
                >
                  Send request
                </button>

                <Link
                  href="tel:8238482384"
                  className="block w-full rounded-full border border-black/30 py-2.5 text-center text-xs font-semibold text-black transition-colors hover:border-black"
                >
                  Call 82384 82384
                </Link>

                {submitted && (
                  <p className="rounded-2xl bg-cream px-3 py-2 text-center text-[12px] font-medium text-black">
                    Request sent! Our team will contact you shortly.
                  </p>
                )}

                <p className="pt-1 text-center text-[11px] text-brown/70">
                  No spam. The property manager calls back within 2 hours.
                </p>
              </form>
            </div>
          </aside>
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <HostelGalleryModal
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          images={galleryImages}
          initialIndex={galleryIndex}
          title={hostel.name}
        />
      )}
    </section>
  );
}
