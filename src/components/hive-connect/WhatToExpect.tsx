import Heading from "../utils/Heading";

interface ExpectCard {
  number: string;
  title: string;
  description: string;
  cardClass: string;
  numberClass: string;
}

const expectCards: ExpectCard[] = [
  {
    number: "01",
    title: "Entrepreneur guidance",
    description: "A network of founders and professionals from every walk of life, guiding students who want to build something of their own.",
    cardClass: "bg-yellow text-black",
    numberClass: "text-black/85",
  },
  {
    number: "02",
    title: "Business events",
    description: "Talk shows and interactive sessions with our network — the real-world knowledge college doesn’t cover.",
    cardClass: "bg-dark-brown text-white",
    numberClass: "text-white/90",
  },
  {
    number: "03",
    title: "Proficiency workshops",
    description: "Hands-on workshops to apply what you learn and get sharper in the field you want to work in.",
    cardClass: "bg-cream text-black border border-beige",
    numberClass: "text-black/85",
  },
];

export default function WhatToExpect() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        <Heading firstText="What to expect." />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {expectCards.map((card) => (
            <div
              key={card.number}
              className={`flex aspect-[4/5] flex-col justify-between rounded-[28px] p-6 sm:p-8 ${card.cardClass}`}
            >
              <span
                className={`font-unbounded text-4xl sm:text-5xl lg:text-6xl font-bold ${card.numberClass}`}
              >
                {card.number}
              </span>

              <div className="space-y-4">
                <h3 className="max-w-[16rem] font-unbounded text-lg sm:text-xl lg:text-2xl font-bold leading-snug sm:pb-14">
                  {card.title}
                </h3>
                <p className="sm:hidden font-unbounded text-sm lg:text-lg font-light leading-snug">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs font-medium text-brown/75 sm:text-sm">
          Hover a panel to open it.
        </p>
      </div>
    </section>
  );
}
