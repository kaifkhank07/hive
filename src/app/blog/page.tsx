import { generateSEO } from "@/lib/seo";
import BlogsJournal from "@/components/blogs/BlogsJournal";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";

export const metadata = generateSEO({
  title: "Blog & Student Living Journal",
  description:
    "City guides, hostel living tips, student life stories, and community highlights from Hive.",
  path: "/blog",
});

export default function BlogsPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <BlogsJournal />
      <GeneralCta
        text="Get the buzz, once a month."
        headingWidth="max-w-[42rem]"
        description="City guides and Hive news — no spam. Or just call us."
        buttons={[
          { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
          { type: "link", label: `Call ${info_data.mobile}`, href: `tel:${info_data.mobile}` },
        ]}
      />
    </main>
  );
}
