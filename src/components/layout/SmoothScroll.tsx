"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, type LenisProps } from "lenis/react";
import type { ReactNode } from "react";

const defaultOptions: LenisProps["options"] = {
  lerp: 0.1,
  duration: 1.2,
  smoothWheel: true,
  syncTouch: false,
  anchors: true,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
};

interface SmoothScrollProps {
  children: ReactNode;
  options?: LenisProps["options"];
}

export default function SmoothScroll({
  children,
  options,
}: SmoothScrollProps) {
  const mergedOptions = options
    ? { ...defaultOptions, ...options }
    : defaultOptions;

  return (
    <ReactLenis root options={mergedOptions}>
      {children}
    </ReactLenis>
  );
}
