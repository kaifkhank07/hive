"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import Eyebrow from "@/components/utils/Eyebrow";
import Heading from "@/components/utils/Heading";
import Description from "@/components/utils/Description";
import ScrollReveal from "@/components/animation/ScrollReveal";
import {
  clearThankYouAccess,
  parseThankYouAccess,
  readThankYouRaw,
  subscribeThankYouAccess,
  THANK_YOU_REDIRECT_SECONDS,
} from "@/lib/thank-you";

function formatVisitDate(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function ThankYouContent() {
  const router = useRouter();
  const rawAccess = useSyncExternalStore(
    subscribeThankYouAccess,
    readThankYouRaw,
    () => null
  );
  const payload = useMemo(() => parseThankYouAccess(rawAccess), [rawAccess]);

  const [countdown, setCountdown] = useState<{
    forCreatedAt: number;
    left: number;
  }>({ forCreatedAt: 0, left: THANK_YOU_REDIRECT_SECONDS });
  const hasNavigatedRef = useRef(false);

  const secondsLeft =
    payload && countdown.forCreatedAt === payload.createdAt
      ? countdown.left
      : THANK_YOU_REDIRECT_SECONDS;

  useEffect(() => {
    if (payload) {
      hasNavigatedRef.current = false;
      return;
    }
    if (!hasNavigatedRef.current) {
      router.replace("/");
    }
  }, [payload, router]);

  const navigateAway = useCallback(
    (targetPath: string) => {
      if (hasNavigatedRef.current) return;
      hasNavigatedRef.current = true;
      clearThankYouAccess();
      router.replace(targetPath || "/");
    },
    [router]
  );

  useEffect(() => {
    if (!payload) return;

    const createdAt = payload.createdAt;
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        const currentLeft =
          prev.forCreatedAt === createdAt
            ? prev.left
            : THANK_YOU_REDIRECT_SECONDS;

        if (currentLeft <= 1) {
          window.clearInterval(timer);
          return { forCreatedAt: createdAt, left: 0 };
        }

        return { forCreatedAt: createdAt, left: currentLeft - 1 };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [payload]);

  useEffect(() => {
    if (payload && secondsLeft === 0) {
      navigateAway(payload.returnTo);
    }
  }, [payload, secondsLeft, navigateAway]);

  if (!payload) {
    return <section className="min-h-[60vh]" aria-hidden="true" />;
  }

  const isBookedVisit = payload.type === "booked-visit";
  const formattedDate = formatVisitDate(payload.visitDate);
  const progressPercent = (secondsLeft / THANK_YOU_REDIRECT_SECONDS) * 100;

  return (
    <section className="w-full py-12 sm:py-16 lg:py-24">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <ScrollReveal
          stagger={0.08}
          className="mx-auto max-w-3xl rounded-[32px] border border-beige bg-white p-8 text-center shadow-sm sm:p-12 lg:p-14"
        >
          {/* Check Badge */}
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-black text-yellow shadow-sm">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-6 w-6 stroke-current"
              aria-hidden="true"
            >
              <path
                d="M5 10.5l3.2 3.2L15 7"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <Eyebrow
            text={
              isBookedVisit
                ? "01 // Visit Request Confirmed"
                : "01 // Enquiry Confirmed"
            }
          />

          <Heading
            firstText={isBookedVisit ? "Visit Request" : "Thank You For"}
            secondText={isBookedVisit ? "Confirmed." : "Reaching Out."}
            className="mt-4"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />

          <Description
            text={
              isBookedVisit
                ? `Thank you${payload.name ? `, ${payload.name}` : ""}. Our residence team will reach out within 2 hours to confirm your visit${payload.city ? ` in ${payload.city}` : ""}${formattedDate ? ` for ${formattedDate}` : ""}.`
                : `Thank you${payload.name ? `, ${payload.name}` : ""}. Our Hive Hostels team has received your enquiry${payload.city ? ` for ${payload.city}` : ""} and will reach out to you shortly.`
            }
            className="mx-auto mt-5 max-w-[54ch]"
          />

          {/* Auto-redirect Countdown */}
          <div className="mt-8 flex flex-col items-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brown/80">
              Returning back in {secondsLeft}{" "}
              {secondsLeft === 1 ? "second" : "seconds"}...
            </p>

            <div className="mt-3 h-1.5 w-48 overflow-hidden rounded-full bg-beige/60">
              <div
                className="h-full rounded-full bg-black transition-all duration-1000 ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigateAway(payload.returnTo)}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-black px-6 py-3 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
            >
              Return Back Now
            </button>

            <button
              type="button"
              onClick={() => navigateAway("/hostel-listing")}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-beige bg-ivory px-6 py-3 text-xs font-semibold text-black transition-colors hover:border-black sm:text-sm"
            >
              Explore Hostels
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
