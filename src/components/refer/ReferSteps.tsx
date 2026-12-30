import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

const steps = [
  {
    number: "1",
    title: "Share your code",
    description: "Send it to friends moving to a Hive city.",
  },
  {
    number: "2",
    title: "They sign up and book",
    description: "Your friend uses your code when they book a Hive.",
  },
  {
    number: "3",
    title: "You both earn",
    description:
      "Vouchers worth up to ₹1,000 each, once the booking is verified.",
  },
];

export default function ReferSteps() {
  return (
    <section className="w-full border-y border-black bg-yellow py-10 sm:py-12 lg:py-16">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:px-6 lg:px-20">
        <ScrollReveal>
          <Heading firstText="Three steps." secondText="That's it." />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {steps.map((step, index) => (
            <ScrollReveal
              key={step.number}
              delay={index * 0.06}
              duration={0.55}
              className="grid"
            >
              <div className="flex min-h-[165px] flex-col justify-between rounded-3xl border border-black bg-white p-6 sm:p-7">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black font-unbounded text-sm font-bold text-yellow">
                  {step.number}
                </span>

                <div className="mt-6">
                  <h3 className="font-unbounded  text-[18px] sm:text-[20px] font-bold text-black">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[16px] leading-relaxed text-brown">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
