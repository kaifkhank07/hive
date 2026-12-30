import Eyebrow from "@/components/utils/Eyebrow";
import Description from "@/components/utils/Description";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface PrivacySection {
  number: string;
  title: string;
  paragraphs: string[];
  emailLink?: boolean;
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    number: "1",
    title: "Purpose of collection and Processing",
    paragraphs: [
      'We may collect your title, name, gender, date of birth, email address, mobile number, location, and other personally identifiable information that you submit on the Website and Application ("Personally Identifiable Information") to provide you:- with a smooth, efficient and customized experience;- to enable us to reach out to you about services offered by us;- to enable us to improve our services;- to process your requests (such as replying to your queries or complaints);- to evaluate your candidature for prospective career opportunities with us;- to drive marketing campaign, promotional communications for which you have consented;- to protect our vital interests PII collected for the aforesaid purposes will not be posted in areas of the Website and Application viewable by the public or users of the site.',
    ],
  },
  {
    number: "2",
    title: "How We Collect Your Personal Data",
    paragraphs: [
      "We collect Data in the following ways:-PII is given to us by you; and-PII is collected automatically under your visit to the Website and Application.",
    ],
  },
  {
    number: "3",
    title: "Data shared by You",
    paragraphs: [
      "AHPL may collect your PII in several ways from your use of this Website and Application, for instance:- When you contact us through the Website or Application (through any form vis. e-mail address, hyperlink, or social media address posted therein);- When you register with us to receive our services;- When you complete surveys conducted by or for us;- When you elect to receive any communications (including any newsletter, promotional offers) from us and- Information may be voluntarily provided by you",
    ],
  },
  {
    number: "4",
    title: "Data that is Collected Automatically",
    paragraphs: [
      "We automatically collect some information about your visit to the Website and Application. This information helps us to make improvements to Website and Application content and navigation and includes your IP address and the way you use and interact with its content, namely:- Our web servers or affiliates who provide analytics and performance enhancement services collect IP addresses, operating system details, browsing details, device details, and language settings. This information is aggregated to measure the number of visits, average time spent on the site, pages viewed, and similar information. We use this information to measure the site usage, improve the content and ensure safety and security, as well enhance the performance of the Website.- We may collect your PII automatically via Cookies, in line with the cookie settings on your browser. For more information about cookies, please see the section below, titled “Cookies”.",
    ],
  },
  {
    number: "5",
    title: "Use of Cookies",
    paragraphs: [
      "This Website and Application may place and access certain Cookies on your computer, or mobile and uses them to improve your experience of using the Website and Application. Before the Website and Application places cookies on your computer, or mobile, you will be presented with a message bar requesting your consent to set those Cookies. You may, if you wish, deny consent to the placing of Cookies; however certain features of the Website may not function fully or as intended. You can choose to enable or disable Cookies in your internet browser. By default, most internet browsers accept Cookies, but this can be changed. For further details, please consult the help menu in your internet browser.",
    ],
  },
  {
    number: "6",
    title: "Transfer of personally identifiable information",
    paragraphs: [
      "The PII that we collect from you may be transferred to and stored at locations that may or not be in India. It may also be processed by staff operating outside the territory of India, who work for or are engaged by us.",
    ],
  },
  {
    number: "7",
    title: "Links to other websites",
    paragraphs: [
      "Our Website and Application have links that redirect you to our social networking pages such as Facebook, Twitter, LinkedIn, YouTube, and others that may be added from time to time. Your visits and activity thereon vis-à-vis those portals shall be governed by their privacy policies applicable for visiting their sites. Please go through their privacy policies to get information on their Privacy Practices.",
    ],
  },
  {
    number: "8",
    title: "Partner",
    paragraphs: [
      "To enable us to provide you enhanced and secured user experience, we may enter into contracts with various third-party vendors from time to time. Such engagement may involve sharing your PII. To the extent a third party has access to your PII, we will ask them to treat it at least as protectively as they treat personally identifiable information they obtain from their other authorized sources. We do not market or sell your data to any third party.",
    ],
  },
  {
    number: "9",
    title: "Data retention policy",
    paragraphs: [
      "We will retain data for a reasonable time and/or as may be statutorily required to be maintained as per applicable law/ or arising out of legitimate purposes. We shall take reasonable steps to destroy or permanently de-identify PII that is no longer needed, including that processed by third-party vendors engaged by the Company from time to time.",
    ],
  },
  {
    number: "10",
    title: "Changing your personally identifiable information",
    paragraphs: [
      'We give you the ability to edit your PII at any time, a request thereto should be made to [·]. We will, however, retain in our files and databases the PII you have requested to remove to use it in some circumstances, such as to resolve disputes, troubleshoot problems, and enforce our Terms and Conditions of Use. Further, such prior PII is never completely removed from our databases due to technical and legal constraints, including stored "backup" systems. Therefore, you should not expect that all of your PII will be completely removed from our databases in response to your requests.',
    ],
  },
  {
    number: "11",
    title: "Regulatory obligations",
    paragraphs: [
      "Due to the existing regulatory environment, we cannot ensure that all of your Personal Information will never be disclosed in ways not otherwise described in this Privacy Policy. By way of example (without limiting the foregoing), we may be required to disclose your PII to the government, law enforcement agencies, etc.",
    ],
  },
  {
    number: "12",
    title: "Data security",
    paragraphs: [
      "To protect your privacy and security, we will also take reasonable steps to verify your identity before granting access. We are committed to protecting your PII in our custody and have taken reasonable steps to ensure appropriate physical, technical and managerial safeguards are in place to protect your Data from unauthorized access, alteration, transmission, and deletion. We use encryption at relevant points to protect your data. We have a process for regularly testing the effectiveness of our technical and organizational measures for ensuring the security of the processing.",
    ],
  },
  {
    number: "13",
    title: "Disclaimer",
    paragraphs: [
      "To protect your privacy, as stated above, we will make our best efforts and adopt the best Industry Standards Information Practices, however, you understand that 100% security does not exist over the internet. You are responsible for protecting your PII and you should not share your login credentials and/or leave your devices unattended while you are accessing the Website, Application, etc. The Company does not guarantee and you should not expect in the event of a malware attack or negligence on your part that your Personal Information will remain private.",
    ],
  },
  {
    number: "14",
    title: "Your consent",
    paragraphs: [
      "By accepting this Privacy Policy and our Terms, you expressly consent to our use and disclosure of your Personal Information in the manner prescribed in this Privacy Policy.",
    ],
  },
  {
    number: "15",
    title: "Rights under applicable laws",
    paragraphs: [
      "We are processing your data basis the consent you have provided by accepting this Privacy Policy. We acknowledge your right to access, rectification, erasure, restriction of the processing, data portability, and object to the processing of your data. However, these rights are not absolute and are subject to contract, applicable legislation, a record-keeping requirement under applicable statutes, ongoing disputes, or potential disputes we may foresee. To exercise these rights concerning your data you may contact hello@thehivehostels.com. In the event of any misconduct/fraud/cybercrime, etc. on your part, the Company shall be at liberty to use your PII as evidence in the Court of law and shall also be entitled to carry out investigations/inquiries as it deems fit with the help of private agencies or authorities as it deems fit. By you consenting to this Notice, you agree to share your PII for the aforesaid purposes and understand that exercise of your rights to that extent shall be restricted.",
    ],
  },
  {
    number: "16",
    title: "Questions and grievances/ right to lodge a complaint",
    paragraphs: [
      "In the event, you are of the view that your data is not processed for the purposes as disclosed in this Privacy Policy or if you have any query related to your privacy of information or about your rights under applicable law, please feel free to contact us at:",
    ],
    emailLink: true,
  },
  {
    number: "17",
    title: "Notification of changes",
    paragraphs: [
      "We expressly reserve at its sole discretion the right to change this Privacy Policy periodically in the future without prior notice to the Users. Users shall review our Privacy Policy regularly to be sure they are fully updated with our practices and procedures in this area.",
    ],
  },
  {
    number: "18",
    title: "Questions and updates",
    paragraphs: [
      "If you have any questions or suggestions about our privacy practices, please feel free to contact us at:",
    ],
    emailLink: true,
  },
];

export default function PrivacyContent() {
  return (
    <section className="w-full bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-(--container-width) px-4 sm:px-6 lg:px-10">
        {/* Hero Header */}
        <ScrollReveal
          stagger={0.08}
          delay={0.2}
          className="rounded-3xl border border-beige bg-cream/60 p-6 sm:p-10 lg:p-12"
        >
          <Eyebrow text="Legal & Privacy" />
          <h1 className="mt-3 font-unbounded text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <Description
            text="How COLSTAY PVT LTD / AHPL collects, uses, protects, and manages personally identifiable information across www.thehivehostels.com and our Application."
            className="mt-4 max-w-3xl"
          />
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Quick Navigation Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-2xl border border-beige bg-white p-5 lg:sticky lg:top-24">
              <ScrollReveal delay={0.1}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A00]">
                  Sections
                </p>
                <nav aria-label="Privacy policy sections" className="mt-4 space-y-1.5">
                  {PRIVACY_SECTIONS.map((section) => (
                    <a
                      key={section.number}
                      href={`#privacy-section-${section.number}`}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-brown transition-colors hover:bg-cream hover:text-dark-brown"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-[11px] font-bold text-dark-brown">
                        {section.number}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  ))}
                </nav>
              </ScrollReveal>
            </div>
          </aside>

          {/* Sections Content */}
          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            {/* Introductory Statement */}
            <ScrollReveal>
              <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-brown sm:text-[15px]">
                  Our privacy is important to us and COLSTAY PVT LTD is committed
                  to protecting the same. We have adopted the following Privacy
                  Policy, which applies to all personally identifiable information
                  (‘PII’) that you provide to AHPL through{" "}
                  <span className="font-medium text-dark-brown">
                    www.thehivehostels.com
                  </span>{" "}
                  (the &quot;Website&quot;) and [·] (the “Application”). You must
                  also review and accept our Website &amp; Application Terms of Use
                  as it is also applicable and govern your use of the Website and
                  Application. This Privacy Policy does not apply to any PII that
                  you may provide to third parties, such as through other sites
                  linked to the Website and Application. Please be aware that if
                  you choose to visit such third party sites, you should contact
                  such third parties directly to determine their respective
                  privacy policies because that third party&apos;s privacy policy
                  and not our Website&apos;s and Applications will govern your
                  activities and any PII you disclose while visiting the third
                  party site. This privacy policy explains the purposes for which
                  AHPL processes your PII through its Website and Application.
                </p>
              </div>
            </ScrollReveal>

            {PRIVACY_SECTIONS.map((section) => (
              <ScrollReveal key={section.number}>
                <article
                  id={`privacy-section-${section.number}`}
                  className="scroll-mt-24 rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 border-b border-beige/70 pb-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-yellow font-unbounded text-sm font-bold text-dark-brown">
                      {section.number}
                    </span>
                    <h2 className="font-unbounded text-base font-bold text-dark-brown sm:text-lg">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-brown sm:text-[15px]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>
                        {paragraph}
                        {section.emailLink && idx === section.paragraphs.length - 1 && (
                          <>
                            {" "}
                            <a
                              href="mailto:hello@thehivehostels.com"
                              className="font-semibold text-dark-brown underline decoration-yellow underline-offset-4 hover:text-[#8A5A00]"
                            >
                              hello@thehivehostels.com
                            </a>
                          </>
                        )}
                      </p>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
