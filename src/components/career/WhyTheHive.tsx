import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";

interface WhyCard {
  title: string;
  description: string;
  cardClass: string;
  dotClass: string;
  descClass: string;
}

const whyCards: WhyCard[] = [
  {
    title: "Work that matters",
    description:
      "Run a community that feels like home away from home. That counts.",
    cardClass: "bg-yellow text-black",
    dotClass: "bg-black",
    descClass: "text-black/80",
  },
  {
    title: "A team that bonds",
    description:
      "Active, energetic and built on looking out for each other.",
    cardClass: "bg-dark-brown text-white",
    dotClass: "bg-yellow",
    descClass: "text-white/75",
  },
  {
    title: "Grow fast",
    description:
      "New cities, new hostels — more hands on more, sooner.",
    cardClass: "bg-white text-black border border-beige",
    dotClass: "bg-yellow",
    descClass: "text-brown/85",
  },
  {
    title: "Live the brand",
    description:
      "Community events aren't an extra here. It's the job.",
    cardClass: "bg-cream text-black border border-beige",
    dotClass: "bg-black",
    descClass: "text-brown/85",
  },
];

export default function WhyTheHive() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        <ScrollReveal>
          <Heading firstText="Why the hive." />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {whyCards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              delay={index * 0.06}
              duration={0.55}
              className="grid"
            >
              <div
                className={`flex min-h-[210px] flex-col justify-between rounded-[24px] p-6 sm:min-h-[230px] sm:p-7 ${card.cardClass}`}
              >
                <span
                  className={`h-7 w-7 sm:h-9 sm:w-9 rounded-full ${card.dotClass}`}
                  aria-hidden="true"
                />

                <div className="space-y-2 pt-8">
                  <h3 className="font-unbounded text-[16px] sm:text-[24px] font-bold leading-snug">
                    {card.title}
                  </h3>
                  <p className={`text-[12px] sm:text-[16px] leading-relaxed ${card.descClass}`}>
                    {card.description}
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
