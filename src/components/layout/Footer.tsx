import Link from "next/link";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "All Hostels", href: "#hostels" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Gallery", href: "#gallery" },
      { label: "FAQ", href: "#faq" },
      { label: "Blog", href: "#blog" },
      { label: "Site Map", href: "#sitemap" },
    ],
  },
  {
    title: "Hive",
    links: [
      { label: "Hive Luxe", href: "#hive-luxe" },
      { label: "Hive Connect", href: "#hive-connect" },
      { label: "Careers", href: "#careers" },
      { label: "Partner with Us", href: "#partner" },
      { label: "Investors", href: "#investors" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "#contact" },
      { label: "Terms & Condition", href: "#terms" },
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Refund Policy", href: "#refunds" },
    ],
  },
  {
    title: "PG By City",
    links: [
      { label: "PG in Delhi", href: "#hostels" },
      { label: "PG in Mumbai", href: "#hostels" },
      { label: "PG in Indore", href: "#hostels" },
      { label: "PG in Dehradun", href: "#hostels" },
      { label: "PG in Bangalore", href: "#hostels" },
      { label: "PG in Noida", href: "#hostels" },
      { label: "PG in Greater Noida", href: "#hostels" },
      { label: "PG in Ahmedabad", href: "#hostels" },
      { label: "PG in Jaipur", href: "#hostels" },
    ],
  },
];

const bottomLinks = [
  { label: "Instagram", href: "#instagram" },
  { label: "LinkedIn", href: "#linkedin" },
  { label: "Facebook", href: "#facebook" },
  { label: "Terms", href: "#terms" },
  { label: "Privacy", href: "#privacy" },
  { label: "Refunds", href: "#refunds" },
  { label: "Aurus ↗", href: "#aurus" },
];

export default function Footer() {
  return (
    <footer className="mt-6 sm:mt-8 lg:mt-14 w-full rounded-t-[32px] bg-dark-brown text-white sm:rounded-t-[40px]">
      <div className="max-w-width mx-auto px-6 pt-12 pb-6 sm:px-10 sm:pt-16 lg:px-20 space-y-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Contact Column */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-unbounded text-2xl font-bold leading-snug text-white sm:text-3xl">
              Moving to a new city?{" "}
              <span className="text-yellow">We&apos;ll save you a room.</span>
            </h2>

            <div className="flex flex-col items-start gap-3">
              <Link
                href="tel:8238482384"
                className="inline-flex items-center justify-center rounded-full bg-yellow px-6 py-3 text-xs font-bold text-black transition-opacity hover:opacity-90 sm:text-sm"
              >
                Call 82384 82384
              </Link>
              <Link
                href="mailto:hello@thehivehostels.com"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-xs font-medium text-white transition-colors hover:border-yellow hover:text-yellow sm:text-sm"
              >
                hello@thehivehostels.com
              </Link>
            </div>

            <p className="max-w-xs text-[12px] sm:text-[14px] leading-relaxed text-white/55">
              1001, 1002, Sapphire Plaza, Dadabhai Rd, Pond Gaothan, Navpada,
              Kamala Nagar, Vile Parle West, Mumbai, Maharashtra 400056
            </p>
          </div>

          {/* Right Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.title} className="space-y-3 sm:space-y-4">
                <h3 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-widest text-yellow">
                  {column.title}
                </h3>
                <ul className="space-y-0.5 sm:space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-white/80 transition-colors hover:text-yellow sm:text-[15px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="select-none overflow-hidden pt-2">
          <p className="whitespace-nowrap text-center font-unbounded text-[16vw] font-bold leading-[0.88] tracking-tight text-yellow sm:text-[14vw] lg:text-[clamp(100px,13vw,185px)]">
            the hive
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-5 text-[12px] sm:text-[14px] text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 Colstay Private Limited &middot; CIN U55209MH2019PTC325971
          </p>

          <ul className="flex flex-wrap items-center gap-4 sm:gap-5">
            {bottomLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
