"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  scale?: number;
  stagger?: number;
  threshold?: number;
  rootMargin?: string;
  ease?: string;
}

export default function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 32,
  duration = 0.75,
  delay = 0,
  scale = 1,
  stagger = 0,
  threshold = 0.08,
  rootMargin = "0px 0px -8% 0px",
  ease = "power3.out",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const offsetX =
      direction === "left" ? distance : direction === "right" ? -distance : 0;
    const offsetY =
      direction === "up" ? distance : direction === "down" ? -distance : 0;

    const targets =
      stagger > 0 && el.children.length > 0 ? Array.from(el.children) : el;

    let hasAnimated = false;

    const ctx = gsap.context(() => {
      gsap.set(targets, {
        autoAlpha: 0,
        x: offsetX,
        y: offsetY,
        scale,
        willChange: "transform, opacity",
        transition: "none",
      });
    }, containerRef);

    const playReveal = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      ctx.add(() => {
        gsap.to(targets, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          delay,
          stagger: stagger > 0 ? stagger : undefined,
          ease,
          force3D: true,
          clearProps: "transform,opacity,visibility,willChange,transition",
        });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      playReveal();
      return () => ctx.revert();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            playReveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [
    direction,
    distance,
    duration,
    delay,
    scale,
    stagger,
    threshold,
    rootMargin,
    ease,
  ]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
