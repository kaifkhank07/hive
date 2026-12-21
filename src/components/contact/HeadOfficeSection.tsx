import Link from "next/link";

export default function HeadOfficeSection() {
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
                1001, 1002, Sapphire Plaza, Dadabhai Rd, Pond Gaothan, Navpada, Kamala Nagar, Vile Parle West, Mumbai, Maharashtra 400056
              </p>
            </div>

            <Link
              href="https://maps.google.com/?q=Sapphire+Plaza+Dadabhai+Rd+Vile+Parle+West+Mumbai+400056"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-full bg-yellow px-6 py-2.5 text-[14px] font-bold text-black transition-opacity hover:opacity-90 sm:text-[16px]"
            >
              Get directions
            </Link>
          </div>

          {/* Right Embedded Map */}
          <div className="h-[280px] w-full overflow-hidden bg-beige/40 sm:h-[340px] lg:col-span-7 lg:h-full lg:min-h-[360px]">
            <iframe
              title="Colstay Limited - AURUS | HIVE"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0391859310844!2d72.8387122749782!3d19.1059367821048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c992cb87ff35%3A0xe1fecacd1aea46b9!2sColstay%20Limited%20-%20AURUS%20%7C%20HIVE!5e0!3m2!1sen!2sin!4v1797588911417!5m2!1sen!2sin"
              width="100%"
              height="100%"
              className="block h-full w-full border-0"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
