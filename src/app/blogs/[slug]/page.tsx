import { notFound } from "next/navigation";
import BlogDetail from "@/components/blogs/BlogDetail";
import { blogPosts, featuredBlogPost } from "@/data/blogs";
import GeneralCta from "@/components/utils/GeneralCta";

const allPosts = [featuredBlogPost, ...blogPosts];

export function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <BlogDetail post={post} />
      <GeneralCta
        text="See your room before you book it."
        description="Schedule a visit or get a callback — the team replies the same day."
        buttons={[
          { type: "link", label: "Schedule a visit", href: "#" },
          { type: "link", label: "Call 82384 82384", href: "#" },
        ]}
      />
    </main>
  );
}
