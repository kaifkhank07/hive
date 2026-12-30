import Marquee from "../animation/Marquee";

const features = [
  "Meals included",
  "High-speed Wi-Fi",
  "In-house gym",
  "Laundry",
  "Room cleaning",
  "Game zone",
  "Career guidance",
  "App support",
  "Rooftop dining",
  "24/7 Security",
];

export default function FeatureMarquee() {
  return (
    <section className="w-full overflow-hidden py-6 sm:py-8 lg:py-14">
      <div className="relative w-full -rotate-1 border-y border-black bg-yellow py-3 lg:py-5">
        <Marquee duration={45} repeat={4} pauseOnHover>
          {features.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-6 px-3 sm:gap-8 sm:px-5"
            >
              <span className="whitespace-nowrap font-unbounded text-lg font-bold text-black sm:text-2xl">
                {item}
              </span>

              <span className="text-lg font-bold text-black sm:text-xl">
                +
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
