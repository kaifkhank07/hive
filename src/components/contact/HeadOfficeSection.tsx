import { info_data } from "@/data/info";
import Link from "next/link";

export default function HeadOfficeSection() {
  const map = `${info_data.location}${info_data.location.includes("?") ? "&" : "?"
    }output=embed`;

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-black lg:grid-cols-12">
          {/* Left Office Details */}
          <div className="flex min-h-[280px] flex-col space-y-4 sm:space-y-6 p-6 lg:p-12 text-white sm:p-10 lg:col-span-5">
            <svg
              viewBox="0 0 28 32"
              className="h-9 w-8"
              aria-hidden="true"
            >
              <polygon
                points="14,1 27,8.5 27,23.5 14,31 1,23.5 1,8.5"
                fill="var(--color-yellow)"
              />
            </svg>

            <div className="space-y-4">
              <h2 className="font-unbounded text-[24px] sm:text-[28px] font-bold text-white">
                Head office
              </h2>
              <p className="text-[15px] sm:text-[17px] leading-relaxed text-white/75 max-w-[28rem]">
                {info_data.address}
              </p>
            </div>

            <Link
              href={info_data.location}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-full bg-yellow px-6 py-2.5 text-[14px] font-bold text-black transition-opacity hover:opacity-90 sm:text-[16px]"
            >
              Get directions
            </Link>
          </div>

          {/* Right Embedded Map */}
          <div className="relative h-[280px] w-full overflow-hidden bg-beige/40 sm:h-[340px] lg:col-span-7 lg:h-full lg:min-h-[360px]">
            <iframe
              title="Colstay Limited - AURUS | HIVE"
              src={map}
              width="100%"
              height="100%"
              className="block h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
