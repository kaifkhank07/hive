"use client";

import { useEffect, useRef } from "react";
import Image, { ImageProps } from "next/image";
import gsap from "gsap";

export type ImageMoveDirection = "up" | "down" | "left" | "right" | "none";
export type ImageZoomType = "in" | "out" | "none";

export interface AnimatedImageProps extends ImageProps {
  /** Extra classes applied to the image container */
  containerClassName?: string;

  /** Animation duration in seconds */
  duration?: number;

  /** Delay before animation starts in seconds */
  delay?: number;

  /** Zoom animation style: "in" (scale up to 1), "out" (scale down to 1), or "none" */
  zoom?: ImageZoomType;

  /** Custom starting scale (overrides default 0.9 for "in" or 1.12 for "out") */
  zoomScale?: number;

  /** Distance in % the image moves from */
  distance?: number;

  /** Direction the image enters from */
  direction?: ImageMoveDirection;

  /** Initial opacity */
  initialOpacity?: number;

  /** GSAP easing */
  ease?: string;

  /** IntersectionObserver threshold */
  threshold?: number;

  /** IntersectionObserver rootMargin */
  rootMargin?: string;

  /** If true, animation replays whenever image enters viewport */
  replayOnScroll?: boolean;
}

export default function AnimatedImage({
  containerClassName = "",
  duration = 1.1,
  delay = 0,
  zoom = "out",
  zoomScale,
  distance = 12,
  direction = "none",
  initialOpacity = 0,
  ease = "power3.out",
  threshold = 0.08,
  rootMargin = "0px 0px -8% 0px",
  replayOnScroll = false,
  className = "object-cover",
  alt,
  ...props
}: AnimatedImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;

    if (!container || !image) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let xPercent = 0;
    let yPercent = 0;

    switch (direction) {
      case "up":
        yPercent = distance;
        break;
      case "down":
        yPercent = -distance;
        break;
      case "left":
        xPercent = distance;
        break;
      case "right":
        xPercent = -distance;
        break;
      case "none":
        break;
    }

    const startScale =
      zoomScale ?? (zoom === "in" ? 0.9 : zoom === "out" ? 1.12 : 1);

    let hasAnimated = false;

    const ctx = gsap.context(() => {
      gsap.set(image, {
        xPercent,
        yPercent,
        scale: startScale,
        opacity: initialOpacity,
      });
    }, container);

    const playIn = () => {
      if (!replayOnScroll && hasAnimated) return;
      hasAnimated = true;
      ctx.add(() => {
        gsap.to(image, {
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          opacity: 1,
          duration,
          delay,
          ease,
          clearProps: replayOnScroll ? undefined : "transform,opacity",
        });
      });
    };

    const resetOut = () => {
      ctx.add(() => {
        gsap.to(image, {
          xPercent,
          yPercent,
          scale: startScale,
          opacity: initialOpacity,
          duration: duration * 0.5,
          ease,
        });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      playIn();
      return () => ctx.revert();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            playIn();
            if (!replayOnScroll) {
              observer.disconnect();
            }
            break;
          } else if (replayOnScroll && hasAnimated) {
            resetOut();
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [
    direction,
    distance,
    duration,
    delay,
    zoom,
    zoomScale,
    initialOpacity,
    ease,
    threshold,
    rootMargin,
    replayOnScroll,
  ]);

  const isFill = Boolean(props.fill);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${isFill ? "h-full" : ""} overflow-hidden ${containerClassName}`}
    >
      <div ref={imageRef} className="relative h-full w-full">
        <Image className={className} alt={alt} {...props} />
      </div>
    </div>
  );
}
