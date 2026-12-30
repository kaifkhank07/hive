"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Heading from "../utils/Heading";
import HostelGalleryModal from "./HostelGalleryModal";
import RichTextRenderer from "../shared/RichTextRenderer";
import ScrollReveal from "../animation/ScrollReveal";
import MapEmbed from "../utils/MapEmbed";
import AccordionList from "../utils/AccordionList";
import { info_data } from "@/data/info";
import { useHostelStore } from "@/store/useHostelStore";
import { useMasterStore } from "@/store/useMasterStore";
import { useLeadStore } from "@/store/useLeadStore";
import { getCurrentReturnPath, grantThankYouAccess } from "@/lib/thank-you";
import type { SafeHostel, TenantType } from "@/types/hostel.types";

const FALLBACK_CITIES = ["Mumbai", "Noida", "Ahmedabad", "Pune", "Jalandhar"];

function formatTenantLabel(tenantType?: TenantType): string {
  if (tenantType === "girls") return "Girls";
  if (tenantType === "boys") return "Boys";
  if (tenantType === "co-ed") return "Co-Ed";
  return "";
}

function getCityInfo(hostel: SafeHostel): { name: string; slug: string } {
  const rawCity = hostel.location?.city;
  if (rawCity && typeof rawCity === "object" && "city" in rawCity) {
    return { name: rawCity.city, slug: rawCity.slug || "" };
  }
  return { name: "", slug: "" };
}

function getLocalityNames(hostel: SafeHostel): string[] {
  const rawLocality = hostel.location?.locality;
  if (Array.isArray(rawLocality)) {
    return rawLocality
      .map((loc) =>
        loc && typeof loc === "object" && "name" in loc ? loc.name : ""
      )
      .filter(Boolean);
  }
  if (rawLocality && typeof rawLocality === "object" && "name" in rawLocality) {
    return rawLocality.name ? [rawLocality.name] : [];
  }
  return [];
}

interface NamedImageItem {
  name: string;
  imageUrl?: string;
}

function getNamedItemsWithImage(
  items:
    | (string | { name?: string; image?: { url?: string } })[]
    | undefined
): NamedImageItem[] {
  if (!Array.isArray(items)) return [];
  const result: NamedImageItem[] = [];
  for (const item of items) {
    if (item && typeof item === "object" && "name" in item && item.name) {
      result.push({
        name: item.name,
        imageUrl: item.image?.url || undefined,
      });
    }
  }
  return result;
}

export default function HostelDetail({ slug }: { slug: string }) {
  const router = useRouter();
  const {
    publicHostelDetail,
    isLoadingPublicHostelDetail,
    publicHostelDetailError,
    getPublicHostelBySlug,
  } = useHostelStore();
  const { publicCities, fetchPublicCities } = useMasterStore();
  const { createPublicBookedVisit, createPublicEnquiry } = useLeadStore();

  const [inquiryTab, setInquiryTab] = useState<"visit" | "callback">("visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hostelCity, setHostelCity] = useState("");
  const [wantToVisit, setWantToVisit] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [gender, setGender] = useState<"" | "Girls" | "Boys">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    if (slug) {
      void getPublicHostelBySlug(slug);
    }
  }, [slug, getPublicHostelBySlug]);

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

  const hostel =
    publicHostelDetail && publicHostelDetail.slug === slug
      ? publicHostelDetail
      : null;

  const defaultCityName = hostel ? getCityInfo(hostel).name : "";
  const effectiveHostelCity = hostelCity || defaultCityName;

  const galleryImages = useMemo(() => {
    if (!hostel) return [];
    const urls = [
      hostel.frontImage?.url,
      ...(hostel.galleryImages || []).map((img) => img?.url),
    ].filter((u): u is string => Boolean(u && u.trim()));
    return Array.from(new Set(urls));
  }, [hostel]);

  function openGalleryAt(index: number) {
    setGalleryIndex(index);
    setGalleryOpen(true);
  }

  async function handleInquirySubmit(e: React.FormEvent<HTMLFormElement>) {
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

    if (!effectiveHostelCity.trim()) {
      setFormError("Please select a hostel city.");
      return;
    }

    if (inquiryTab === "visit") {
      if (!wantToVisit) {
        setFormError("Please choose your preferred visit date.");
        return;
      }
      if (!collegeName.trim()) {
        setFormError("Please enter your college or university name.");
        return;
      }
    } else if (!gender) {
      setFormError("Please select stay preference (Girls or Boys).");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    try {
      const res =
        inquiryTab === "visit"
          ? await createPublicBookedVisit({
            name: name.trim(),
            number: phoneTrimmed,
            email: email.trim() || undefined,
            hostelCity: effectiveHostelCity.trim(),
            collegeName: collegeName.trim(),
            wantToVisit,
          })
          : await createPublicEnquiry({
            name: name.trim(),
            number: phoneTrimmed,
            email: email.trim() || undefined,
            hostelCity: effectiveHostelCity.trim(),
            gender: gender === "Girls" ? "female" : "male",
          });

      if (!res.success) {
        setFormError(
          res.message || "Unable to submit your request. Please try again."
        );
        return;
      }

      const submittedName = name.trim();
      const submittedCity = effectiveHostelCity.trim();
      const submittedVisitDate = wantToVisit;
      const submittedType = inquiryTab === "visit" ? "booked-visit" : "enquiry";

      setName("");
      setPhone("");
      setEmail("");
      setHostelCity("");
      setWantToVisit("");
      setCollegeName("");
      setGender("");
      setSubmitted(false);

      grantThankYouAccess({
        type: submittedType,
        name: submittedName,
        city: submittedCity,
        visitDate: submittedType === "booked-visit" ? submittedVisitDate : undefined,
        returnTo: getCurrentReturnPath(),
      });
      router.push("/thank-you");
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoadingPublicHostelDetail && !hostel) {
    return (
      <section className="w-full py-6 sm:py-8 lg:py-12">
        <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20 animate-pulse">
          <div className="space-y-4">
            <div className="h-4 w-56 rounded bg-beige/70" />
            <div className="h-10 w-80 rounded bg-beige/70" />
            <div className="h-5 w-96 rounded bg-beige/70" />
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="aspect-[16/11] w-full rounded-3xl bg-beige/70 lg:col-span-6 lg:min-h-[340px]" />
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[16/10] w-full rounded-2xl bg-beige/70 sm:rounded-3xl"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!hostel) {
    return (
      <section className="w-full py-16 sm:py-24">
        <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 text-center space-y-4">
          <Heading firstText="Hostel not found" />
          <Description
            text={
              publicHostelDetailError ||
              "The hostel you are looking for is unavailable or does not exist."
            }
            className="mx-auto max-w-md"
          />
          <div className="pt-2">
            <Link
              href="/hostel-listing"
              className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
            >
              Browse all hostels
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const cityInfo = getCityInfo(hostel);
  const localityNames = getLocalityNames(hostel);
  const mainLocalityAndCity = [localityNames[0], cityInfo.name]
    .filter(Boolean)
    .join(", ");
  const locationText = [...localityNames, cityInfo.name]
    .filter(Boolean)
    .join(", ");
  const addressLine = hostel.location?.address?.trim() || "";

  const tenantLabel = formatTenantLabel(hostel.tenantType);
  const rentAmount = hostel.rent?.amount;
  const priceLabel =
    typeof rentAmount === "number" && rentAmount > 0
      ? `₹${rentAmount.toLocaleString("en-IN")}`
      : "";
  const rentFrequency =
    hostel.rent?.frequency &&
      typeof hostel.rent.frequency === "object" &&
      "name" in hostel.rent.frequency
      ? hostel.rent.frequency.name
      : "";

  const amenitiesList = getNamedItemsWithImage(hostel.amenities);
  const occupanciesList = getNamedItemsWithImage(hostel.occupancy).map(
    (o) => o.name
  );
  const servicesList = getNamedItemsWithImage(hostel.services);

  const institutesList = (hostel.institute || [])
    .map((entry) => {
      const inst = entry.institute;
      const instName =
        inst && typeof inst === "object" && "name" in inst ? inst.name : "";
      if (!instName) return null;
      return {
        name: instName,
        distance: entry.distance?.trim() || "",
      };
    })
    .filter((item): item is { name: string; distance: string } => Boolean(item));

  const institutesWithDistance = institutesList.filter(
    (item) => item.distance.length > 0
  );
  const institutesWithoutDistance = institutesList.filter(
    (item) => item.distance.length === 0
  );

  const faqsList = (hostel.faqs || []).filter(
    (f) => f.question?.trim() && f.answer?.trim()
  );

  const hasMapCoords =
    typeof hostel.location?.latitude === "number" &&
    typeof hostel.location?.longitude === "number";
  const mapQuerySource = hasMapCoords
    ? `${hostel.location.latitude},${hostel.location.longitude}`
    : [hostel.title, hostel.location?.address, locationText]
      .filter(Boolean)
      .join(", ");
  const mapsQuery = mapQuerySource ? encodeURIComponent(mapQuerySource) : "";
  const externalMapUrl =
    hostel.location?.mapUrl ||
    (mapsQuery ? `https://maps.google.com/?q=${mapsQuery}` : "");

  const hasLocationSection = Boolean(
    addressLine || mapsQuery || externalMapUrl
  );

  const statCards: { value: string; label: string }[] = [
    ...(priceLabel
      ? [
        {
          value: priceLabel,
          label: rentFrequency ? `Starting / ${rentFrequency}` : "Starting rent",
        },
      ]
      : []),
    ...(tenantLabel ? [{ value: tenantLabel, label: "Stay type" }] : []),
    ...(institutesList.length > 0
      ? [{ value: String(institutesList.length), label: "Colleges nearby" }]
      : []),
    ...(amenitiesList.length > 0
      ? [{ value: String(amenitiesList.length), label: "Amenities" }]
      : []),
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Hostels", href: "/hostel-listing" },
    // ...(cityInfo.name
    //   ? [
    //     {
    //       label: cityInfo.name,
    //       href: cityInfo.slug
    //         ? `/hostel-listing?city=${encodeURIComponent(cityInfo.slug)}`
    //         : "/hostel-listing",
    //     },
    //   ]
    //   : []),
    { label: hostel.title },
  ];

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20">
        {/* Top Breadcrumb & Title */}
        <ScrollReveal className="space-y-4">
          <Breadcrumb items={breadcrumbItems} />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {tenantLabel && (
              <span className="rounded-full bg-black px-3 py-1 text-[11px] font-bold text-yellow">
                {tenantLabel}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
              Beds available
            </span>
          </div>

          <Heading firstText={hostel.title} />
          {mainLocalityAndCity && <Description text={mainLocalityAndCity} />}
        </ScrollReveal>

        {/* Photo Bento Gallery */}
        {galleryImages.length > 0 && (
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
              {/* Main Left Photo */}
              <button
                type="button"
                onClick={() => openGalleryAt(0)}
                className={`group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-3xl bg-beige/40 lg:aspect-auto lg:min-h-[340px] ${galleryImages.length === 1 ? "lg:col-span-12" : "lg:col-span-6"
                  }`}
              >
                <Image
                  src={galleryImages[0]}
                  alt={hostel.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes={
                    galleryImages.length === 1
                      ? "100vw"
                      : "(max-width: 1024px) 100vw, 50vw"
                  }
                />
              </button>

              {/* Right 2x2 Grid */}
              {galleryImages.length > 1 && (
                <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                  {galleryImages.slice(1, 5).map((src, index, sliced) => (
                    <div
                      key={`${src}-${index}`}
                      className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-beige/40 sm:rounded-3xl"
                    >
                      <button
                        type="button"
                        onClick={() => openGalleryAt(index + 1)}
                        className="relative h-full w-full cursor-pointer"
                        aria-label={`Open ${hostel.title} photo ${index + 2}`}
                      >
                        <Image
                          src={src}
                          alt={`${hostel.title} view ${index + 2}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 50vw, 25vw"
                        />
                      </button>

                      {index === sliced.length - 1 && (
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
              )}
            </div>
          </ScrollReveal>
        )}

        {/* Main Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Details */}
          <div className="min-w-0 space-y-10 lg:col-span-8">
            {/* Quick Stat Cards */}
            {statCards.length > 0 && (
              <ScrollReveal stagger={0.06} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {statCards.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-beige bg-white p-4"
                  >
                    <p className="font-unbounded text-[16px] sm:text-[18px] font-bold text-black">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-[12px] text-brown/75">
                      {card.label}
                    </p>
                  </div>
                ))}
              </ScrollReveal>
            )}

            {/* About */}
            {hostel.description && (
              <ScrollReveal className="space-y-2.5">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  About {hostel.title}
                </h2>
                <RichTextRenderer
                  content={hostel.description}
                  className="text-[16px] sm:text-[18px] leading-relaxed text-brown!"
                />
              </ScrollReveal>
            )}

            {/* Room Types */}
            {occupanciesList.length > 0 && (
              <ScrollReveal className="space-y-2">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  Room types
                </h2>
                <p className="text-[15px] sm:text-[17px] text-brown">
                  {occupanciesList.join(", ")} room types &mdash; our team shares
                  current availability and prices on a call.
                </p>
              </ScrollReveal>
            )}

            {/* Amenities */}
            {amenitiesList.length > 0 && (
              <ScrollReveal className="space-y-4">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {amenitiesList.map((amenity) => (
                    <div
                      key={amenity.name}
                      className="min-w-0 flex items-center gap-2.5 rounded-2xl border border-beige bg-white px-3.5 py-2.5"
                    >
                      {amenity.imageUrl ? (
                        <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-cream">
                          <Image
                            src={amenity.imageUrl}
                            alt={amenity.name}
                            fill
                            className="object-cover"
                            sizes="24px"
                          />
                        </div>
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow text-[11px] font-bold text-black">
                          &#10003;
                        </span>
                      )}
                      <span className="text-[12px] sm:text-[14px] font-medium text-black">
                        {amenity.name}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* In Your Room */}
            {servicesList.length > 0 && (
              <ScrollReveal className="space-y-4">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  In your room
                </h2>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {servicesList.map((service) => (
                    <div
                      key={service.name}
                      className="min-w-0 flex items-center gap-2.5 rounded-2xl border border-beige bg-white px-3.5 py-2.5"
                    >
                      {service.imageUrl ? (
                        <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-cream">
                          <Image
                            src={service.imageUrl}
                            alt={service.name}
                            fill
                            className="object-cover"
                            sizes="24px"
                          />
                        </div>
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow text-[11px] font-bold text-black">
                          &#9733;
                        </span>
                      )}
                      <span className="text-[12px] sm:text-[14px] font-medium text-black">
                        {service.name}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* Colleges Nearby */}
            {institutesList.length > 0 && (
              <ScrollReveal className="space-y-4">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  Colleges nearby
                </h2>

                {institutesWithDistance.length > 0 && (
                  <div className="divide-y divide-beige border-y border-beige">
                    {institutesWithDistance.map((college) => (
                      <div
                        key={college.name}
                        className="flex items-center justify-between py-3 text-[17px]"
                      >
                        <span className="font-semibold text-black">
                          {college.name}
                        </span>
                        <span className="text-[15px] text-brown/75">
                          {college.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {institutesWithoutDistance.length > 0 && (
                  <div className="pt-2">
                    <p className="text-[15px] sm:text-[17px] font-semibold text-black">
                      Also popular with students of
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {institutesWithoutDistance.map((college) => (
                        <span
                          key={college.name}
                          className="rounded-full border border-beige bg-white px-3 py-1 text-[13px] text-brown"
                        >
                          {college.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </ScrollReveal>
            )}

            {/* Location */}
            {hasLocationSection && (
              <ScrollReveal className="space-y-4">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  Location
                </h2>
                {addressLine && (
                  <p className="text-[15px] sm:text-[17px] text-brown">
                    {addressLine}
                  </p>
                )}

                {mapsQuery && (
                  <div className="h-[260px] w-full overflow-hidden rounded-3xl border border-beige bg-beige/40 sm:h-[300px]">
                    <MapEmbed
                      title={`${hostel.title} Location Map`}
                      src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    />
                  </div>
                )}

                {externalMapUrl && (
                  <Link
                    href={externalMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black"
                  >
                    Open in Google Maps
                    <span aria-hidden="true">&#8599;</span>
                  </Link>
                )}
              </ScrollReveal>
            )}

            {/* Good to Know (FAQ) */}
            {faqsList.length > 0 && (
              <ScrollReveal className="space-y-4">
                <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-black">
                  Good to know
                </h2>
                <AccordionList
                  defaultOpenId={
                    faqsList[0] ? `${faqsList[0].question}-0` : null
                  }
                  items={faqsList.map((faq, index) => ({
                    id: `${faq.question}-${index}`,
                    title: faq.question,
                    content: <p>{faq.answer}</p>,
                  }))}
                />
              </ScrollReveal>
            )}
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <ScrollReveal>
              <div className="rounded-[28px] border border-beige bg-white p-5 shadow-sm sm:p-6">
                {priceLabel && (
                  <>
                    <p className="text-[12px] font-medium text-brown/75">
                      Starting at
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-unbounded text-[28px] sm:text-[36px] font-bold text-black">
                        {priceLabel}
                      </span>
                      {rentFrequency && (
                        <span className="text-[12px] text-brown">
                          / {rentFrequency}
                        </span>
                      )}
                    </div>
                  </>
                )}

                {/* Inquiry Tabs */}
                <div
                  className={`${priceLabel ? "mt-5" : ""} grid grid-cols-2 gap-1 rounded-full bg-cream p-1`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setInquiryTab("visit");
                      setFormError(null);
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
                      setFormError(null);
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

                {formError && (
                  <p
                    role="alert"
                    className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                  >
                    {formError}
                  </p>
                )}

                <form onSubmit={handleInquirySubmit} className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="hostel-name"
                      className="block text-[12px] font-semibold text-black"
                    >
                      Full Name <span className="text-black">*</span>
                    </label>
                    <input
                      id="hostel-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="hostel-phone"
                        className="block text-[12px] font-semibold text-black"
                      >
                        Mobile Number <span className="text-black">*</span>
                      </label>
                      <input
                        id="hostel-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="+91"
                        className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hostel-email"
                        className="block text-[12px] font-semibold text-black"
                      >
                        Email Address
                      </label>
                      <input
                        id="hostel-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="hostel-city"
                        className="block text-[12px] font-semibold text-black"
                      >
                        Hostel City <span className="text-black">*</span>
                      </label>
                      <select
                        id="hostel-city"
                        required
                        value={effectiveHostelCity}
                        onChange={(e) => setHostelCity(e.target.value)}
                        disabled={isSubmitting}
                        className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3 py-2 text-[12px] text-black outline-none focus:border-black disabled:opacity-60"
                      >
                        <option value="">Select City</option>
                        {cityOptions.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {inquiryTab === "visit" ? (
                      <div>
                        <label
                          htmlFor="hostel-wantToVisit"
                          className="block text-[12px] font-semibold text-black"
                        >
                          Want to Visit <span className="text-black">*</span>
                        </label>
                        <input
                          id="hostel-wantToVisit"
                          type="date"
                          required
                          min={new Date().toISOString().split("T")[0]}
                          value={wantToVisit}
                          onChange={(e) => setWantToVisit(e.target.value)}
                          disabled={isSubmitting}
                          className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3 py-2 text-[12px] text-black outline-none focus:border-black disabled:opacity-60"
                        />
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="hostel-gender"
                          className="block text-[12px] font-semibold text-black"
                        >
                          Gender <span className="text-black">*</span>
                        </label>
                        <select
                          id="hostel-gender"
                          required
                          value={gender}
                          onChange={(e) =>
                            setGender(e.target.value as "Girls" | "Boys")
                          }
                          disabled={isSubmitting}
                          className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3 py-2 text-[12px] text-black outline-none focus:border-black disabled:opacity-60"
                        >
                          <option value="">Select</option>
                          <option value="Girls">Girls</option>
                          <option value="Boys">Boys</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {inquiryTab === "visit" && (
                    <div>
                      <label
                        htmlFor="hostel-college"
                        className="block text-[12px] font-semibold text-black"
                      >
                        College <span className="text-black">*</span>
                      </label>
                      <input
                        id="hostel-college"
                        type="text"
                        required
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        disabled={isSubmitting}
                        placeholder="e.g. NMIMS, Mithibai, etc."
                        className="mt-1 w-full rounded-xl border border-beige bg-ivory px-3.5 py-2 text-[12px] text-black placeholder:text-brown/50 outline-none focus:border-black disabled:opacity-60"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 w-full cursor-pointer rounded-full bg-black py-3 text-xs font-semibold text-yellow transition-colors hover:bg-brown disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : inquiryTab === "visit"
                        ? "Request Visit"
                        : "Request Callback"}
                  </button>

                  <Link
                    href={`tel:${info_data.mobile}`}
                    className="block w-full rounded-full border border-black/30 py-2.5 text-center text-xs font-semibold text-black transition-colors hover:border-black"
                  >
                    Call {info_data.mobile}
                  </Link>

                  {hostel.brochure?.url && (
                    <Link
                      href={hostel.brochure.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-full border border-beige bg-ivory py-2.5 text-center text-xs font-semibold text-black transition-colors hover:border-black"
                    >
                      Download Brochure
                    </Link>
                  )}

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
            </ScrollReveal>
          </aside>
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && galleryImages.length > 0 && (
        <HostelGalleryModal
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          images={galleryImages}
          initialIndex={galleryIndex}
          title={hostel.title}
        />
      )}
    </section>
  );
}
