"use client";

import { Children, type ReactNode } from "react";

export interface StickyStackProps {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
}

export default function StickyStack({
  children,
  className = "",
  itemClassName = "sticky top-24 h-[520px] sm:h-[600px] lg:h-[440px]",
}: StickyStackProps) {
  const items = Children.toArray(children);

  return (
    <div className={`relative ${className}`}>
      {items.map((child, index) => (
        <div
          key={index}
          className={itemClassName}
          style={{ zIndex: index + 1 }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
