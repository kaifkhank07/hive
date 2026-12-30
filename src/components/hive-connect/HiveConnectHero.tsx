"use client";

import { useState } from "react";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import EnquiryModal from "../shared/EnquiryModal";
import ScrollReveal from "../animation/ScrollReveal";
import ScaleMotion from "../animation/ScaleMotion";

export default function HiveConnectHero() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <ScrollReveal stagger={0.08} delay={0.2} className="space-y-5 sm:space-y-6 lg:col-span-6">
            <Eyebrow text="Hive Connect · Flagship Program" />

            <Heading
              firstText="The connection to your"
              secondText="development."
              className="max-w-2xl"
              secondTextClassName="mt-1 inline-block rounded-xl sm:rounded-2xl bg-yellow px-4 py-1 text-black"
            />

            <Description
              text="Mentors, events and workshops — every Hive resident gets access to the resources, network and experiences that help them go further."
              className="max-w-[31rem]"
            />

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsEnquiryOpen(true)}
                className="cursor-pointer rounded-full bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
              >
                Join the next session
              </button>
            </div>
          </ScrollReveal>

          {/* Right Hub-and-Spoke Diagram */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative h-[360px] w-full max-w-[380px] sm:h-[440px] sm:max-w-[470px] lg:h-[500px] lg:max-w-[540px]">
              {/* Connecting Lines */}
              <svg
                viewBox="0 0 360 340"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <line
                  x1="180"
                  y1="165"
                  x2="78"
                  y2="58"
                  stroke="#1A1508"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <line
                  x1="180"
                  y1="165"
                  x2="288"
                  y2="58"
                  stroke="#1A1508"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <line
                  x1="180"
                  y1="165"
                  x2="68"
                  y2="256"
                  stroke="#1A1508"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <line
                  x1="180"
                  y1="165"
                  x2="184"
                  y2="290"
                  stroke="#1A1508"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <line
                  x1="180"
                  y1="165"
                  x2="292"
                  y2="246"
                  stroke="#1A1508"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
              </svg>

              {/* Center YOU Node */}
              <div className="absolute top-[48.53%] left-[50%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.95} to={1.07} duration={2.8}>
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-black bg-yellow shadow-sm sm:h-36 sm:w-36 lg:h-40 lg:w-40">
                    <span className="font-unbounded text-xl font-bold tracking-tight text-black sm:text-2xl lg:text-3xl">
                      YOU
                    </span>
                  </div>
                </ScaleMotion>
              </div>

              {/* Mentors */}
              <div className="absolute top-[17.06%] left-[21.67%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.93} to={1.09} duration={2.6}>
                  <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-dark-brown text-white shadow-sm sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                    <span className="text-xs font-semibold sm:text-sm lg:text-base">
                      Mentors
                    </span>
                  </div>
                </ScaleMotion>
              </div>

              {/* Events */}
              <div className="absolute top-[17.06%] left-[80%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.93} to={1.09} duration={2.6}>
                  <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border border-black/75 bg-white text-black shadow-sm sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                    <span className="text-xs font-semibold sm:text-sm lg:text-base">
                      Events
                    </span>
                  </div>
                </ScaleMotion>
              </div>

              {/* Founders */}
              <div className="absolute top-[75.29%] left-[18.89%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.93} to={1.09} duration={2.6}>
                  <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border border-black/75 bg-white text-black shadow-sm sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                    <span className="text-xs font-semibold sm:text-sm lg:text-base">
                      Founders
                    </span>
                  </div>
                </ScaleMotion>
              </div>

              {/* Hive */}
              <div className="absolute top-[85.29%] left-[51.11%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.92} to={1.1} duration={2.4}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-dark-brown text-yellow shadow-sm sm:h-[72px] sm:w-[72px] lg:h-20 lg:w-20">
                    <span className="text-xs font-bold sm:text-sm lg:text-base">
                      Hive
                    </span>
                  </div>
                </ScaleMotion>
              </div>

              {/* Workshops */}
              <div className="absolute top-[72.35%] left-[81.11%] z-10 -translate-x-1/2 -translate-y-1/2">
                <ScaleMotion random from={0.93} to={1.09} duration={2.6}>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-black/30 bg-cream text-black shadow-sm sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                    <span className="text-xs font-semibold sm:text-sm lg:text-base">
                      Workshops
                    </span>
                  </div>
                </ScaleMotion>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </section>
  );
}
