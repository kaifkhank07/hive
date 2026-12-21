import BlogsJournal from "@/components/blogs/BlogsJournal";
import GeneralCta from "@/components/utils/GeneralCta";

export default function BlogsPage() {
  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <BlogsJournal />
      <GeneralCta
        text="Get the buzz, once a month."
        headingWidth="max-w-[42rem]"
        description="City guides and Hive news — no spam. Or just call us."
        buttons={[
          { type: "link", label: "Schedule a visit", href: "#" },
          { type: "link", label: "Call 82384 82384", href: "#" },
        ]}
      />
    </main>
  );
}
