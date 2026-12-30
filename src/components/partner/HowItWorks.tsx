import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

const steps = [
  {
    number: "01",
    title: "Share details",
    description: "Fill the form — takes two minutes.",
  },
  {
    number: "02",
    title: "We meet",
    description: "A call or site visit with our partnerships team.",
  },
  {
    number: "03",
    title: "Proposal",
    description: "A clear plan and terms that work for both sides.",
  },
  {
    number: "04",
    title: "Go live",
    description: "We get to work, and students move in.",
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-12">
      <div className="relative max-w-width mx-auto px-6 sm:px-8 lg:px-16 py-10 sm:py-12 lg:py-16 space-y-6 sm:space-y-8 lg:space-y-10 rounded-[32px] bg-black overflow-hidden">
        {/* Decorative Top Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -right-4 hidden h-52 w-60 rounded-b-3xl bg-dark-brown lg:block"
        />

        <ScrollReveal>
          <Heading
            firstText="How it"
            secondText="works."
            className="z-10 text-white"
          />
        </ScrollReveal>

        <div className="relative z-10 mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <ScrollReveal
              key={step.number}
              delay={index * 0.06}
              duration={0.55}
              className="border-t border-yellow/70 pt-4"
            >
              <p className="font-unbounded text-2xl font-bold text-yellow sm:text-3xl">
                {step.number}
              </p>
              <h3 className="mt-3 font-unbounded text-[18px] sm:text-[20px] font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[14px] sm:text-[16px] leading-relaxed text-white/75">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
