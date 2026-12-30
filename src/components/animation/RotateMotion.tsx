"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export type RotateDirection = "right" | "left";

export interface RotateMotionProps {
  children: ReactNode;
  direction?: RotateDirection;
  duration?: number;
  className?: string;
}

export default function RotateMotion({
  children,
  direction = "right",
  duration = 16,
  className = "",
}: RotateMotionProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const angle = direction === "left" ? -360 : 360;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotation: angle,
        duration,
        repeat: -1,
        ease: "none",
        force3D: true,
      });
    }, targetRef);

    return () => ctx.revert();
  }, [direction, duration]);

  return (
    <div ref={targetRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
