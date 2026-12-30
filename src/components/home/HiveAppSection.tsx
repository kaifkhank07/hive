import Link from "next/link";
import Heading from "../utils/Heading";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import ScrollReveal from "../animation/ScrollReveal";
import FloatMotion from "../animation/FloatMotion";
import RotateMotion from "../animation/RotateMotion";

const appItems = [
  {
    title: "AC not cooling",
    subtitle: "Technician on the way",
    subtitleClassName: "text-[#B45309]",
  },
  {
    title: "Extra pillow",
    subtitle: "Delivered",
    subtitleClassName: "text-[#15803D]",
  },
  {
    title: "Tonight's dinner",
    subtitle: "Paneer tikka · dal · jeera rice",
    subtitleClassName: "text-brown",
  },
  {
    title: "Rent receipt",
    subtitle: "Download PDF",
    subtitleClassName: "text-brown",
  },
];

export default function HiveAppSection() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white bg-dark-brown overflow-hidden rounded-[32px]">
          {/* Decorative Top Accent */}
          <RotateMotion
            direction="right"
            duration={24}
            className="pointer-events-none absolute top-[-40] right-[-40] z-0 hidden lg:block"
          >
            <div
              aria-hidden="true"
              className="h-80 w-80 rounded-[40px] bg-[#2B2412]"
            />
          </RotateMotion>

          {/* Left Content */}
          <ScrollReveal stagger={0.08} delay={0.2} className="lg:col-span-7 space-y-3 sm:space-y-4">
            <Eyebrow text="The Hive Hostels App" className="text-yellow" />

            <Heading
              firstText="We're here for you."
              secondText="Always."
              className="max-w-2xl text-white"
              secondTextClassName="text-yellow"
            />

            <Description text="Raise a complaint, request a repair, ask for anything &mdash; and track it till it&apos;s done." className="text-cream max-w-[30rem]" />

            {/* Store Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#app-store"
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-black transition-colors hover:bg-cream"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span className="text-left leading-tight">
                  <span className="block text-[10px] sm:text-[12px] font-medium text-brown">
                    Download on the
                  </span>
                  <span className="block text-sm sm:text-md font-bold text-black">
                    App Store
                  </span>
                </span>
              </Link>

              <Link
                href="#google-play"
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-black transition-colors hover:bg-cream"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.46-1.202V3.016c0-.465.172-.892.46-1.202zm11.24 11.24l2.742 2.742-10.67 6.077 7.928-8.819zm3.662-2.084l2.927 1.667c.748.426.748 1.3 0 1.726l-2.927 1.667-3.031-3.03 3.031-2.03zm-3.662-.024L6.922 2.127l10.67 6.077-2.742 2.742z" />
                </svg>
                <span className="text-left leading-tight">
                  <span className="block text-[10px] sm:text-[12px] font-medium text-brown">
                    Get it on
                  </span>
                  <span className="block text-sm sm:text-md font-bold text-black">
                    Google Play
                  </span>
                </span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right App Mockup Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end z-10">
            <FloatMotion
              direction="up"
              distance={10}
              duration={3.4}
              className="w-full max-w-[300px]"
            >
              <div className="w-full border-7 rounded-[28px] bg-ivory p-5 text-black">
                <p className="font-unbounded text-lg font-bold text-black">
                  Hi Riya
                </p>
                <p className="mt-0.5 text-[12px] text-brown">
                  Della By Hive &middot; Room 204
                </p>

                <button
                  type="button"
                  className="mt-3.5 w-full cursor-pointer rounded-xl bg-yellow py-3 px-2 text-left text-sm font-semibold text-black"
                >
                  + New request
                </button>

                <div className="mt-3.5 space-y-2.5">
                  {appItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-beige bg-white px-3.5 py-2.5"
                    >
                      <p className="text-[13px] font-bold text-black">
                        {item.title}
                      </p>
                      <p className={`mt-0.5 text-[13px] ${item.subtitleClassName}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FloatMotion>
          </div>
        </div>
      </div>
    </section>
  );
}
