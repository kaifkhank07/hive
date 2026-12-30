import Image from "next/image";
import Link from "next/link";
import Heading from "../utils/Heading";
import { useAssets } from "@/data/assets";
import { info_data } from "@/data/info";
import ScrollReveal from "../animation/ScrollReveal";

interface BrandType {
  image: string;
  description: string;
}

export default function ColstayFamily() {
  const assets = useAssets();

  const pressData: BrandType[] = [
    {
      image: assets.client5,
      description: "On Hive's plan to reach 20,000 beds across 20+ cities.",
    },
    {
      image: assets.client2,
      description: "India's first luxury hostel for students and professionals.",
    },
    {
      image: assets.client1,
      description: "How Hive is rethinking the student hostel.",
    },
  ];

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <ScrollReveal className="max-w-width mx-auto px-4 sm:space-y-8 sm:px-6 lg:px-20 space-y-6 lg:space-y-10">
        <Heading firstText="The Colstay" secondText="family." />

        <ScrollReveal delay={0.2} className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
          {/* The Hive Hostels Card */}
          <div className="flex min-h-[210px] flex-col justify-between rounded-3xl bg-yellow p-6 text-black sm:min-h-[230px] sm:p-8">
            <div className="flex h-9 items-center">
              <Image
                src={assets.brand1}
                alt="Hive Hostels"
                width={2590}
                height={1055}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </div>

            <div className="mt-8">
              <h4 className="font-unbounded text-[22px] sm:text-[24px] lg:text-[26px] font-bold leading-snug text-black">
                The Hive Hostels
              </h4>
              <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] lg:text-[17px] leading-relaxed text-darkb-rown">
                Premium student living, priced for students. You&apos;re here.
              </p>
            </div>
          </div>

          {/* Aurus Card */}
          <Link
            href={info_data.family?.[0].href || "#"}
            target="_blank"
            className="group flex min-h-[210px] flex-col justify-between rounded-3xl border border-beige/70 bg-white p-6 text-black transition-transform duration-200 hover:-translate-y-1 sm:min-h-[230px] sm:p-8"
          >
            <div className="flex h-9 items-center">
              <Image
                src={assets.brand2}
                alt="Aurus"
                width={674}
                height={107}
                className="h-5 w-auto object-contain sm:h-6"
              />
            </div>

            <div className="mt-8">
              <h4 className="font-unbounded text-[22px] sm:text-[24px] lg:text-[26px] font-bold leading-snug text-black">
                Aurus{" "}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
              </h4>
              <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] lg:text-[17px] leading-relaxed text-brown">
                Luxury student residences for those who want the top floor of
                student life.
              </p>
            </div>
          </Link>
        </ScrollReveal>

        {/* Press Mentions */}
        <ScrollReveal stagger={0.08} delay={0.2} className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-3 sm:gap-8">
          {pressData.map((item, index) => (
            <div key={index} className="border-t border-black/75 pt-5">
              <div className="flex h-8 items-center">
                <Image
                  src={item.image}
                  alt="Brand Image"
                  width={280}
                  height={42}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-brown sm:text-[15px] lg:text-[17px]">
                {item.description}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </ScrollReveal>
    </section>
  );
}
