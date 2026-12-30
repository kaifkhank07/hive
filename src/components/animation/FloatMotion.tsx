"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export type FloatDirection = "up" | "down";

export interface FloatMotionProps {
  children: ReactNode;
  direction?: FloatDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export default function FloatMotion({
  children,
  direction = "up",
  distance = 12,
  duration = 3.2,
  delay = 0,
  className = "",
}: FloatMotionProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const offsetY = direction === "down" ? distance : -distance;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: offsetY,
        duration,
        delay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });
    }, targetRef);

    return () => ctx.revert();
  }, [direction, distance, duration, delay]);

  return (
    <div ref={targetRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
