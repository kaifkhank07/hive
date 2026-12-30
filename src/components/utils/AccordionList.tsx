"use client";

import { useState, type ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  meta?: ReactNode;
}

export interface AccordionListProps {
  items: AccordionItem[];
  openId?: string | null;
  defaultOpenId?: string | null;
  onToggle?: (id: string) => void;
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
  titleClassName?: string;
  rightGroupClassName?: string;
  iconClassName?: string;
  contentClassName?: string;
  iconVariant?: "text" | "svg";
  minusLabel?: string;
  expandLabel?: string;
  collapseLabel?: string;
}

export default function AccordionList({
  items,
  openId: controlledOpenId,
  defaultOpenId = null,
  onToggle,
  className = "divide-y divide-beige border-y border-beige",
  itemClassName = "py-4",
  buttonClassName = "flex w-full cursor-pointer items-center justify-between gap-4 text-left",
  titleClassName = "font-unbounded text-sm font-bold text-black sm:text-base",
  rightGroupClassName = "flex shrink-0 items-center gap-3",
  iconClassName = "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-bold text-black",
  contentClassName = "mt-2.5 pr-8 text-xs leading-relaxed text-brown sm:text-sm",
  iconVariant = "text",
  minusLabel = "−",
  expandLabel = "Expand item",
  collapseLabel = "Collapse item",
}: AccordionListProps) {
  const [uncontrolledOpenId, setUncontrolledOpenId] = useState<string | null>(
    defaultOpenId
  );

  const isControlled = controlledOpenId !== undefined;
  const activeOpenId = isControlled ? controlledOpenId : uncontrolledOpenId;

  const handleToggle = (id: string) => {
    if (onToggle) {
      onToggle(id);
      return;
    }
    setUncontrolledOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={className}>
      {items.map((item) => {
        const isOpen = activeOpenId === item.id;
        return (
          <div key={item.id} className={itemClassName}>
            <button
              type="button"
              onClick={() => handleToggle(item.id)}
              aria-expanded={isOpen}
              className={buttonClassName}
            >
              <span className={titleClassName}>{item.title}</span>

              <div className={rightGroupClassName}>
                {item.meta}
                <span
                  className={iconClassName}
                  aria-label={isOpen ? collapseLabel : expandLabel}
                >
                  {iconVariant === "svg" ? (
                    isOpen ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    )
                  ) : isOpen ? (
                    minusLabel
                  ) : (
                    "+"
                  )}
                </span>
              </div>
            </button>

            <div
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
                }`}
            >
              <div className="overflow-hidden">
                <div className={contentClassName}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
