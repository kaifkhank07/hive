"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import Heading from "../utils/Heading";
import ScrollReveal from "../animation/ScrollReveal";
import { useContentStore } from "@/store/useContentStore";
import type { SafeBlog } from "@/types/blog.types";

function formatBlogDate(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getExcerpt(post: SafeBlog): string {
  if (post.subtitle?.trim()) return post.subtitle.trim();
  return (post.description || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function RelatedBlogs({ slug }: { slug: string }) {
  const { relatedBlogs, isLoadingRelatedBlogs, fetchRelatedBlogs } =
    useContentStore();

  useEffect(() => {
    if (slug) {
      void fetchRelatedBlogs(slug, 3);
    }
  }, [slug, fetchRelatedBlogs]);

  if (!isLoadingRelatedBlogs && relatedBlogs.length === 0) {
    return null;
  }

  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 rounded-[32px] bg-cream px-6 py-10 sm:space-y-8 sm:px-8 sm:py-12 lg:space-y-10 lg:px-16 lg:py-16">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading firstText="Keep reading" />

          <Link
            href="/blog"
            className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
          >
            All articles
          </Link>
        </ScrollReveal>

        {/* Cards */}
        {isLoadingRelatedBlogs && relatedBlogs.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 animate-pulse">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="space-y-3">
                <div className="aspect-[16/10] w-full rounded-2xl bg-beige/70" />
                <div className="h-3.5 w-28 rounded bg-beige/70" />
                <div className="h-6 w-3/4 rounded bg-beige/70" />
                <div className="h-4 w-full rounded bg-beige/70" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {relatedBlogs.map((post, index) => (
              <ScrollReveal
                key={post.id}
                delay={(index % 3) * 0.06}
                duration={0.55}
                className="grid"
              >
                <RelatedBlogCard post={post} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RelatedBlogCard({ post }: { post: SafeBlog }) {
  const dateLabel = formatBlogDate(post.createdAt);
  const readTimeLabel = post.readDuration
    ? `${post.readDuration} min read`
    : "";
  const metaText = [dateLabel, readTimeLabel].filter(Boolean).join(" · ");
  const excerpt = getExcerpt(post);
  const imageUrl = post.image?.url || "";

  return (
    <Link
      href={`/blog/${encodeURIComponent(post.slug)}`}
      className="group flex flex-col"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-beige/40">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : null}
      </div>

      {metaText && (
        <p className="mt-3 text-[13px] font-medium text-brown/75">
          {metaText}
        </p>
      )}

      <h3 className="mt-3 line-clamp-3 font-unbounded text-[18px] sm:text-[20px] font-bold leading-snug text-black transition-colors group-hover:text-[#8A5A00]">
        {post.title}
      </h3>

      {excerpt && (
        <p className="mt-2 line-clamp-3 text-[15px] sm:text-[17px] leading-relaxed text-brown">
          {excerpt}
        </p>
      )}
    </Link>
  );
}
