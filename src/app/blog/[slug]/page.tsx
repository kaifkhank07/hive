"use client";

import { use } from "react";
import BlogDetail from "@/components/blogs/BlogDetail";
import RelatedBlogs from "@/components/blogs/RelatedBlogs";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <BlogDetail slug={slug} />
      <RelatedBlogs slug={slug} />
      <GeneralCta
        text="See your room before you book it."
        description="Schedule a visit or get a callback — the team replies the same day."
        buttons={[
          { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
          { type: "link", label: `Call ${info_data.mobile}`, href: `tel:${info_data.mobile}` },
        ]}
      />
    </main>
  );
}
