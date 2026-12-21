
"use client";

const features = [
    "Meals included",
    "High-speed Wi-Fi",
    "In-house gym",
    "Laundry",
    "Room cleaning",
    "24/7 Security",
];

export default function FeatureMarquee() {
    return (
        <section className="w-full overflow-hidden py-6 sm:py-8 lg:py-14">
            <div className="marquee-wrapper relative w-full -rotate-1 border-y border-black bg-yellow py-3 lg:py-5">
                <div className="animate-marquee flex w-max items-center">
                    {[...features, ...features, ...features, ...features].map(
                        (item, index) => (
                            <div
                                key={index}
                                className="flex shrink-0 items-center gap-6 px-3 sm:gap-8 sm:px-5"
                            >
                                <span className="whitespace-nowrap font-unbounded text-lg font-bold text-black sm:text-2xl">
                                    {item}
                                </span>

                                <span className="text-lg font-bold text-black sm:text-xl">
                                    +
                                </span>
                            </div>
                        )
                    )}
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-25%);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
          will-change: transform;
        }

        .marquee-wrapper:hover .animate-marquee {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
        </section>
    );
}
