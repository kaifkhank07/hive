"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export interface ScaleMotionProps {
  children: ReactNode;
  from?: number;
  to?: number;
  duration?: number;
  delay?: number;
  random?: boolean;
  className?: string;
}

export default function ScaleMotion({
  children,
  from = 0.94,
  to = 1.08,
  duration = 2.6,
  delay = 0,
  random = false,
  className = "",
}: ScaleMotionProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const resolvedDuration = random
      ? Math.max(1.8, duration + (Math.random() - 0.5) * 1.4)
      : duration;

    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        el,
        { scale: from },
        {
          scale: to,
          duration: resolvedDuration,
          delay: random ? 0 : delay,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
          force3D: true,
        }
      );

      if (random) {
        tween.progress(Math.random());
      }
    }, targetRef);

    return () => ctx.revert();
  }, [from, to, duration, delay, random]);

  return (
    <div ref={targetRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
