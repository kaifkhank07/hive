"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export type MarqueeDirection = "left" | "right";

export interface MarqueeProps {
  children: ReactNode;
  duration?: number;
  repeat?: number;
  direction?: MarqueeDirection;
  pauseOnHover?: boolean;
  className?: string;
  trackClassName?: string;
}

export default function Marquee({
  children,
  duration = 35,
  repeat = 2,
  direction = "left",
  pauseOnHover = true,
  className = "",
  trackClassName = "",
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const safeRepeat = Math.max(2, Math.floor(repeat));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const stepPercent = 100 / safeRepeat;
    const fromX = direction === "right" ? -stepPercent : 0;
    const toX = direction === "right" ? 0 : -stepPercent;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.fromTo(
        track,
        { xPercent: fromX },
        {
          xPercent: toX,
          duration,
          repeat: -1,
          ease: "none",
        }
      );
    }, trackRef);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, [duration, safeRepeat, direction]);

  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      onMouseEnter={() => {
        if (pauseOnHover) tweenRef.current?.pause();
      }}
      onMouseLeave={() => {
        if (pauseOnHover) tweenRef.current?.play();
      }}
    >
      <div
        ref={trackRef}
        className={`flex w-max items-center will-change-transform ${trackClassName}`}
      >
        {Array.from({ length: safeRepeat }).map((_, copyIndex) => (
          <div
            key={copyIndex}
            className="flex shrink-0 items-center"
            aria-hidden={copyIndex > 0 ? true : undefined}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
