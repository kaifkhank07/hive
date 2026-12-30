import Eyebrow from "@/components/utils/Eyebrow";
import Description from "@/components/utils/Description";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface RefundPolicyItem {
  number: string;
  title: string;
  text: string;
}

const REFUND_POLICIES: RefundPolicyItem[] = [
  {
    number: "1",
    title: "Cancellation on Check-In Day",
    text: 'If you cancel the booking on the day of check-in, the entire amount paid in advance for the rental plan will be "non-refundable".',
  },
  {
    number: "2",
    title: "Cancellation by Hive Hostels",
    text: "If the booking request is canceled by Hive Hostels, the entire amount paid in advance will be automatically refunded within 30 days. Reasons for cancellation from our side can be due to unavailability of beds on the date requested, or any other unforeseen circumstances.",
  },
  {
    number: "3",
    title: "Discrepancy in Personal Information",
    text: "In case there is a discrepancy in the personal information provided to us at the time of booking, due to which the booking request has to be canceled, the entire amount paid in advance for the rental plan will be non-refundable.",
  },
  {
    number: "4",
    title: "No-Show on Check-In Day",
    text: "If there is a no-show on the day of check-in, Hive Hostel reserves the right to cancel your booking. In this event, the entire amount paid would be non-refundable.",
  },
  {
    number: "5",
    title: "Token Amount Bookings",
    text: "If you have paid only the token amount to book the room and then cancel your booking request at any point the token amount paid will not be refunded.",
  },
  {
    number: "6",
    title: "Cancellation Before Lock-In Period",
    text: "If you have already checked in and then decide to cancel your plan before the lock-in period (which is 12 months). The entire amount paid as part of the monthly rental & the Security Deposit will be non-refundable.",
  },
  {
    number: "7",
    title: "National Emergency / Pandemic",
    text: "In the case of a national emergency like a pandemic and if colleges are discontinued, no refunds will be issued from our side and the rental will continue as mentioned in the agreement.",
  },
];

export default function RefundContent() {
  return (
    <section className="w-full bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-(--container-width) px-4 sm:px-6 lg:px-10">
        {/* Hero Header */}
        <ScrollReveal
          stagger={0.08}
          delay={0.2}
          className="rounded-3xl border border-beige bg-cream/60 p-6 sm:p-10 lg:p-12"
        >
          <Eyebrow text="Legal & Booking Policy" />
          <h1 className="mt-3 font-unbounded text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl lg:text-5xl">
            Refund Policy
          </h1>
          <Description
            text="If you have paid the entire amount due for the room in advance and in case you decide to cancel a booking after check-in time or do not show up at the Hive Hostel property, the refund process for the entire amount paid will be subject to the following policies:"
            className="mt-4 max-w-3xl"
          />
        </ScrollReveal>

        {/* Policy List */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Quick Navigation Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-2xl border border-beige bg-white p-5 lg:sticky lg:top-24">
              <ScrollReveal delay={0.1}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A00]">
                  Policies
                </p>
                <nav aria-label="Refund policy sections" className="mt-4 space-y-1.5">
                  {REFUND_POLICIES.map((policy) => (
                    <a
                      key={policy.number}
                      href={`#refund-policy-${policy.number}`}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-brown transition-colors hover:bg-cream hover:text-dark-brown"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-[11px] font-bold text-dark-brown">
                        {policy.number}
                      </span>
                      <span className="leading-snug">{policy.title}</span>
                    </a>
                  ))}
                </nav>
              </ScrollReveal>
            </div>
          </aside>

          {/* Policies Content */}
          <div className="space-y-5 lg:col-span-8 xl:col-span-9">
            {REFUND_POLICIES.map((policy) => (
              <ScrollReveal key={policy.number}>
                <article
                  id={`refund-policy-${policy.number}`}
                  className="scroll-mt-24 rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-yellow font-unbounded text-sm font-bold text-dark-brown">
                      {policy.number}
                    </span>
                    <div>
                      <h2 className="font-unbounded text-base font-bold text-dark-brown sm:text-lg">
                        {policy.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-brown sm:text-[15px]">
                        {policy.text}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}

            {/* Closing Note */}
            <ScrollReveal>
              <div className="rounded-2xl border border-yellow/60 bg-cream/70 p-6 sm:p-8">
                <p className="text-sm font-semibold leading-relaxed text-dark-brown sm:text-base">
                  We at Hive Hostels are committed to serve you and keep you safe
                  in every way possible
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
