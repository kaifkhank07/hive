"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Breadcrumb from "../utils/Breadcrumb";
import Heading from "../utils/Heading";
import ScrollReveal from "../animation/ScrollReveal";
import { useContentStore } from "@/store/useContentStore";
import { BLOG_CATEGORY_LABELS, type SafeBlog } from "@/types/blog.types";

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

export default function BlogsJournal() {
  const [query, setQuery] = useState("");
  const {
    publicBlogs,
    isLoadingPublicBlogs,
    publicBlogsError,
    fetchPublicBlogs,
  } = useContentStore();

  useEffect(() => {
    if (publicBlogs.length === 0) {
      void fetchPublicBlogs({ limit: 50 });
    }
  }, [fetchPublicBlogs, publicBlogs.length]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    if (!normalizedQuery) return publicBlogs;
    return publicBlogs.filter((post) => {
      const excerpt = getExcerpt(post).toLowerCase();
      const categoryLabel = (
        BLOG_CATEGORY_LABELS[post.category] || post.category || ""
      ).toLowerCase();
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        excerpt.includes(normalizedQuery) ||
        categoryLabel.includes(normalizedQuery)
      );
    });
  }, [normalizedQuery, publicBlogs]);

  const featuredPost = filteredPosts[0] ?? null;
  const gridPosts = filteredPosts.slice(1);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

        {/* Page Header */}
        <ScrollReveal stagger={0.08} className="space-y-4">
          <Eyebrow text="The Hive Journal" />

          <Heading firstText="Buzz." />

          <Description
            text="Guides, city hacks and honest advice for students moving away from home."
            className="max-w-[34rem]"
          />

          {/* Search Input */}
          <div className="pt-2">
            <div className="flex max-w-sm items-center gap-2 rounded-full border border-beige bg-white px-4 py-2">
              <svg
                className="h-4 w-4 shrink-0 text-brown/60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                aria-label="Search articles"
                className="w-full bg-transparent text-xs text-black placeholder:text-brown/55 outline-none sm:text-sm"
              />
            </div>
          </div>
        </ScrollReveal>

        {isLoadingPublicBlogs && publicBlogs.length === 0 ? (
          <div className="space-y-8 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] p-4 border border-beige/70 bg-white rounded-[28px] gap-6">
              <div className="aspect-[16/10] w-full rounded-[22px] bg-beige/60 lg:min-h-[300px]" />
              <div className="flex flex-col justify-center space-y-4 py-6 lg:p-10">
                <div className="h-5 w-32 rounded-full bg-beige/60" />
                <div className="h-8 w-3/4 rounded bg-beige/60" />
                <div className="h-4 w-full rounded bg-beige/60" />
                <div className="h-10 w-40 rounded-full bg-beige/60" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-[16/10] w-full rounded-2xl bg-beige/60" />
                  <div className="h-3.5 w-28 rounded bg-beige/60" />
                  <div className="h-6 w-3/4 rounded bg-beige/60" />
                </div>
              ))}
            </div>
          </div>
        ) : publicBlogsError && publicBlogs.length === 0 ? (
          <div className="rounded-3xl border border-beige bg-white p-10 text-center">
            <p className="font-unbounded text-base font-bold text-black">
              Unable to load articles
            </p>
            <p className="mt-1 text-xs text-brown">{publicBlogsError}</p>
          </div>
        ) : (
          <>
            {/* Featured Story */}
            {featuredPost && (
              <ScrollReveal>
                <FeaturedBlogCard post={featuredPost} />
              </ScrollReveal>
            )}

            {/* Articles Grid */}
            {gridPosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
                {gridPosts.map((post, index) => (
                  <ScrollReveal
                    key={post.id}
                    delay={(index % 3) * 0.06}
                    duration={0.55}
                    className="grid"
                  >
                    <BlogCard post={post} />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              !featuredPost && (
                <div className="rounded-3xl border border-beige bg-white p-10 text-center">
                  <p className="font-unbounded text-base font-bold text-black">
                    {normalizedQuery ? "No articles found" : "No articles yet"}
                  </p>
                  <p className="mt-1 text-xs text-brown">
                    {normalizedQuery
                      ? "Try another keyword or clear your search."
                      : "Check back soon for new stories."}
                  </p>
                  {normalizedQuery && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="mt-4 cursor-pointer rounded-full bg-black px-5 py-2 text-xs font-semibold text-yellow"
                    >
                      Clear search
                    </button>
                  )}
                </div>
              )
            )}
          </>
        )}
      </div>
    </section>
  );
}

function FeaturedBlogCard({ post }: { post: SafeBlog }) {
  const dateLabel = formatBlogDate(post.createdAt);
  const readTimeLabel = post.readDuration
    ? `${post.readDuration} min read`
    : "";
  const metaText = [dateLabel, readTimeLabel].filter(Boolean).join(" · ");
  const excerpt = getExcerpt(post);
  const imageUrl = post.image?.url || "";

  return (
    <article className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] p-4 border border-beige/70 bg-white rounded-[28px] overflow-hidden">
      {/* Left Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-beige/40 lg:aspect-auto lg:min-h-[300px] lg:rounded-[28px]">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            priority
            className="object-cover transition-transform duration-500 hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        ) : null}
      </div>

      {/* Right Content */}
      <div className="flex flex-col justify-center py-6 sm:py-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-brown/75">
          <span className="rounded-full bg-cream px-2.5 py-0.5 sm:px-3 sm:py-1.5 text-[13px] font-bold tracking-wider text-[#8A5A00]">
            Latest
          </span>
          {metaText && <span>{metaText}</span>}
        </div>

        <h2 className="mt-3 font-unbounded text-[18px] sm:text-[32px] font-bold leading-snug text-black">
          {post.title}
        </h2>

        {excerpt && (
          <p className="mt-3 line-clamp-3 text-[15px] sm:text-[17px] leading-relaxed text-brown max-w-[32rem]">
            {excerpt}
          </p>
        )}

        <Link
          href={`/blog/${encodeURIComponent(post.slug)}`}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-black bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-transparent hover:text-black cursor-pointer"
        >
          Read the story
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

function BlogCard({ post }: { post: SafeBlog }) {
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
