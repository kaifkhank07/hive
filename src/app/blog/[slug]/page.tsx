import type { Metadata } from "next";
import BlogDetail from "@/components/blogs/BlogDetail";
import RelatedBlogs from "@/components/blogs/RelatedBlogs";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";
import { getBlogDetailMetadata } from "@/lib/detail-metadata";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getBlogDetailMetadata(slug);
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <BlogDetail slug={slug} />
      <RelatedBlogs slug={slug} />
      <GeneralCta
        text="See your room before you book it."
        description="Schedule a visit or get a callback — the team replies the same day."
        buttons={[
          { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
          {
            type: "link",
            label: `Call ${info_data.mobile}`,
            href: `tel:${info_data.mobile}`,
          },
        ]}
      />
    </main>
  );
}
