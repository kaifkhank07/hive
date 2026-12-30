"use client"

import Link from "next/link";
import Heading from "./Heading";
import Description from "./Description";
import { useState } from "react";
import ScheduleVisitModal from "../shared/ScheduleVisitModal";
import EnquiryModal from "../shared/EnquiryModal";
import ScrollReveal from "../animation/ScrollReveal";

export type CtaButton =
  | {
    type: "link";
    label: string;
    href: string;
    variant?: "primary" | "outline";
    className?: string;
  }
  | {
    type: "button";
    label: string;
    onClick?: () => void;
    buttonType?: "button" | "submit" | "reset";
    variant?: "primary" | "outline";
    className?: string;
  }
  | {
    type: "modal";
    label: string;
    modal: "schedule-visit" | "enquiry";
    variant?: "primary" | "outline";
    className?: string;
  };

interface GeneralCtaProps {
  text: string;
  description?: string;
  buttons?: CtaButton[];
  headingWidth?: string;
}

const variantClasses: Record<"primary" | "outline", string> = {
  primary:
    "rounded-full border border-black bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-transparent hover:text-black cursor-pointer",
  outline:
    "rounded-full border border-black px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-yellow cursor-pointer",
};

export default function GeneralCta({
  text,
  description,
  buttons = [],
  headingWidth = "max-w-[50rem]",
}: GeneralCtaProps) {
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col gap-6 rounded-[32px] bg-yellow px-6 py-10 text-black sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-14">
          <ScrollReveal stagger={0.08} delay={0.2}>
            <Heading firstText={text} className={`${headingWidth} text-3xl sm:text-4xl lg:text-6xl`} />
            {description && (
              <Description text={description} className="mt-4 text-dark-brown" />
            )}
          </ScrollReveal>

          {buttons.length > 0 && (
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {buttons.map((btn, index) => {
                const variant =
                  btn.variant ?? (index === 0 ? "primary" : "outline");
                const classes = `${variantClasses[variant]} ${btn.className ?? ""}`;

                if (btn.type === "link") {
                  return (
                    <Link
                      key={`${btn.label}-${index}`}
                      href={btn.href}
                      className={classes}
                    >
                      {btn.label}
                    </Link>
                  );
                }

                if (btn.type === "modal") {
                  return (
                    <button
                      key={`${btn.label}-${index}`}
                      type="button"
                      onClick={() => {
                        if (btn.modal === "enquiry") {
                          setIsEnquiryModalOpen(true);
                        } else {
                          setIsVisitModalOpen(true);
                        }
                      }}
                      className={classes}
                    >
                      {btn.label}
                    </button>
                  );
                }

                return (
                  <button
                    key={`${btn.label}-${index}`}
                    type={btn.buttonType ?? "button"}
                    onClick={btn.onClick}
                    className={classes}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ScheduleVisitModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </section>
  );
}
