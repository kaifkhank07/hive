"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { blogPosts, featuredBlogPost, type BlogPost } from "@/data/blogs";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Breadcrumb from "../utils/Breadcrumb";
import Heading from "../utils/Heading";

export default function BlogsJournal() {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    if (!normalizedQuery) return blogPosts;
    return blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.content.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const showFeatured =
    !normalizedQuery ||
    featuredBlogPost.title.toLowerCase().includes(normalizedQuery) ||
    featuredBlogPost.content.toLowerCase().includes(normalizedQuery);

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog" },
          ]}
        />

        {/* Page Header */}
        <div className="space-y-4">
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
        </div>

        {/* Featured Story */}
        {showFeatured && <FeaturedBlogCard post={featuredBlogPost} />}

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          !showFeatured && (
            <div className="rounded-3xl border border-beige bg-white p-10 text-center">
              <p className="font-unbounded text-base font-bold text-black">
                No articles found
              </p>
              <p className="mt-1 text-xs text-brown">
                Try another keyword or clear your search.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 cursor-pointer rounded-full bg-black px-5 py-2 text-xs font-semibold text-yellow"
              >
                Clear search
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}

function FeaturedBlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] p-4 border border-beige/70 bg-white rounded-[28px] overflow-hidden">
      {/* Left Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-beige/40 lg:aspect-auto lg:min-h-[300px] lg:rounded-[28px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Right Content */}
      <div className="flex flex-col justify-center py-6 sm:py-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-brown/75">
          <span className="rounded-full bg-cream px-2.5 py-0.5 sm:px-3 sm:py-1.5 text-[13px] font-bold tracking-wider text-[#8A5A00]">
            Latest
          </span>
          <span>
            {post.date} &middot; {post.readTime}
          </span>
        </div>

        <h2 className="mt-3 font-unbounded text-[18px] sm:text-[32px] font-bold leading-snug text-black max-w-[20rem]">
          {post.title}
        </h2>

        <p className="mt-3 line-clamp-3 text-[15px] sm:text-[17px] leading-relaxed text-brown max-w-[32rem]">
          {post.content}
        </p>

        <Link
          href={`/blogs/${post.slug}`}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-black bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-transparent hover:text-black cursor-pointer"
        >
          Read the story
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group flex flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-beige/40">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <p className="mt-3 text-[13px] font-medium text-brown/75">
        {post.date} &middot; {post.readTime}
      </p>

      <h3 className="mt-3 line-clamp-3 font-unbounded text-[18px] sm:text-[20px] font-bold leading-snug text-black transition-colors group-hover:text-[#8A5A00]">
        {post.title}
      </h3>

      <p className="mt-2 line-clamp-3 text-[15px] sm:text-[17px] leading-relaxed text-brown">
        {post.content}
      </p>
    </Link>
  );
}
