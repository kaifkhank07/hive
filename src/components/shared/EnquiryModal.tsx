"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Eyebrow from "../utils/Eyebrow";
import { useMasterStore } from "@/store/useMasterStore";
import { useLeadStore } from "@/store/useLeadStore";
import { getCurrentReturnPath, grantThankYouAccess } from "@/lib/thank-you";

export interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCity?: string;
}

const FALLBACK_CITIES = ["Mumbai", "Noida", "Ahmedabad", "Pune", "Jalandhar"];

function CheckCircleIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`${className} shrink-0 stroke-current`}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" strokeWidth="1.4" />
      <path
        d="M7 10l2 2 4-4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EnquiryModal({
  isOpen,
  onClose,
  initialCity = "",
}: EnquiryModalProps) {
  const router = useRouter();
  const { publicCities, fetchPublicCities } = useMasterStore();
  const { createPublicEnquiry } = useLeadStore();

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [hostelCity, setHostelCity] = useState(initialCity);
  const [gender, setGender] = useState<"" | "Girls" | "Boys">("");
  const [agreed, setAgreed] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const errorBannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errorMessage && errorBannerRef.current) {
      errorBannerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [errorMessage]);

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

  const handleClose = useCallback(() => {
    if (isSubmitting) return;

    setFullName("");
    setMobileNumber("");
    setEmail("");
    setHostelCity(initialCity || "");
    setGender("");
    setAgreed(false);
    setErrorMessage(null);
    setIsSubmitted(false);

    onClose();
  }, [isSubmitting, onClose, initialCity]);

  useEffect(() => {
    if (!isSubmitted) return;
    const timer = setTimeout(() => {
      handleClose();
    }, 2500);
    return () => clearTimeout(timer);
  }, [isSubmitted, handleClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    const phoneTrimmed = mobileNumber.trim();
    if (!phoneTrimmed) {
      setErrorMessage("Please enter your mobile number.");
      return;
    }

    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
    if (!phoneRegex.test(phoneTrimmed)) {
      setErrorMessage(
        phoneTrimmed.length < 7
          ? "Phone number must be at least 7 characters."
          : "Phone number contains invalid characters. Please enter numbers only."
      );
      return;
    }

    if (!hostelCity.trim()) {
      setErrorMessage("Please select a hostel city.");
      return;
    }

    if (!gender) {
      setErrorMessage("Please select gender (Girls or Boys).");
      return;
    }

    if (!agreed) {
      setErrorMessage("Please agree to the terms and privacy policy.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await createPublicEnquiry({
        name: fullName.trim(),
        number: phoneTrimmed,
        email: email.trim() || undefined,
        hostelCity: hostelCity.trim(),
        gender: gender === "Girls" ? "female" : "male",
      });

      if (!res.success) {
        setErrorMessage(
          res.message || "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      const submittedName = fullName.trim();
      const submittedCity = hostelCity.trim();

      setFullName("");
      setMobileNumber("");
      setEmail("");
      setHostelCity(initialCity || "");
      setGender("");
      setAgreed(false);
      setErrorMessage(null);
      setIsSubmitted(false);
      onClose();

      grantThankYouAccess({
        type: "enquiry",
        name: submittedName,
        city: submittedCity,
        returnTo: getCurrentReturnPath(),
      });
      router.push("/thank-you");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-[44px] w-full rounded-xl border border-beige bg-ivory px-3.5 text-sm text-black outline-none transition-colors focus:border-black disabled:opacity-60 sm:h-[48px]";

  const labelClass =
    "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-brown/80";

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex min-h-full items-start justify-center overflow-y-auto bg-black/60 p-3 py-6 sm:items-center sm:p-6 sm:py-10"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          handleClose();
        }
      }}
    >
      <div className="relative my-auto max-h-[90vh] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-[24px] border border-beige bg-white px-5 py-6 shadow-2xl sm:rounded-[32px] sm:px-8 sm:py-8">
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-3.5 right-3.5 flex cursor-pointer items-center justify-center rounded-full p-2 text-black/50 transition-colors hover:bg-cream hover:text-black disabled:opacity-50 sm:top-6 sm:right-6"
          aria-label="Close modal"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 stroke-current"
            fill="none"
            strokeWidth="1.6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {isSubmitted ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center py-6 text-center sm:min-h-[360px]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow text-black">
              <CheckCircleIcon className="h-6 w-6 text-black" />
            </div>

            <h3 className="font-unbounded text-xl font-bold text-black sm:text-2xl">
              Enquiry Received
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-relaxed text-brown sm:text-sm">
              Our Hive Hostels team will review your enquiry and reach out to
              you shortly.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="mt-6 cursor-pointer rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5 pr-6 sm:mb-6 sm:pr-0">
              <Eyebrow text="Connect with us" />

              <h3 className="mt-2 font-unbounded text-2xl font-bold leading-tight text-black sm:text-3xl lg:text-4xl">
                Enquire Now
              </h3>

              <p className="mt-2 max-w-[540px] text-xs leading-relaxed text-brown sm:text-sm">
                Have a question about hostel availability, dining, or
                amenities? Leave your details and our team will get back to you
                shortly.
              </p>
            </div>

            {errorMessage && (
              <div
                ref={errorBannerRef}
                tabIndex={-1}
                role="alert"
                aria-live="assertive"
                className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs whitespace-pre-line text-rose-700 outline-none sm:mb-5 sm:p-3.5 sm:text-sm"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="enquiry-fullName" className={labelClass}>
                    Full Name <span className="text-black">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="enquiry-mobileNumber" className={labelClass}>
                    Mobile Number <span className="text-black">*</span>
                  </label>
                  <input
                    id="enquiry-mobileNumber"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="+91"
                    className={inputClass}
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="enquiry-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                {/* Hostel City */}
                <div>
                  <label htmlFor="enquiry-city" className={labelClass}>
                    Hostel City <span className="text-black">*</span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="enquiry-city"
                      value={hostelCity}
                      required
                      onChange={(e) => setHostelCity(e.target.value)}
                      disabled={isSubmitting}
                      className={`${inputClass} cursor-pointer appearance-none pr-9`}
                    >
                      <option value="">Select Hostel City</option>
                      {cityOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-brown" />
                  </div>
                </div>

                {/* Gender */}
                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-gender" className={labelClass}>
                    Gender <span className="text-black">*</span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="enquiry-gender"
                      value={gender}
                      required
                      onChange={(e) =>
                        setGender(e.target.value as "Girls" | "Boys")
                      }
                      disabled={isSubmitting}
                      className={`${inputClass} cursor-pointer appearance-none pr-9`}
                    >
                      <option value="">Select Girls or Boys</option>
                      <option value="Girls">Girls</option>
                      <option value="Boys">Boys</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-brown" />
                  </div>
                </div>
              </div>

              {/* Terms Agreement Checkbox */}
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-brown sm:mt-5">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  disabled={isSubmitting}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-black"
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !agreed}
                className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-black text-xs font-semibold uppercase tracking-wider text-yellow transition-colors hover:bg-brown active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
              >
                {isSubmitting ? "Submitting..." : "Request Callback"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default EnquiryModal;
