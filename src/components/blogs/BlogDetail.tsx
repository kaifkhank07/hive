"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Heading from "../utils/Heading";
import RichTextRenderer from "../shared/RichTextRenderer";
import ScrollReveal from "../animation/ScrollReveal";
import { useContentStore } from "@/store/useContentStore";
import { BLOG_CATEGORY_LABELS } from "@/types/blog.types";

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

export default function BlogDetail({ slug }: { slug: string }) {
  const {
    publicBlogDetail,
    isLoadingPublicBlogDetail,
    publicBlogDetailError,
    getPublicBlogBySlug,
  } = useContentStore();

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (slug) {
      void getPublicBlogBySlug(slug);
    }
  }, [slug, getPublicBlogBySlug]);

  const post =
    publicBlogDetail && publicBlogDetail.slug === slug
      ? publicBlogDetail
      : null;

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  function handleShareLinkedIn() {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }

  function handleShareX() {
    if (!post) return;
    const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }

  if (isLoadingPublicBlogDetail && !post) {
    return (
      <article className="w-full py-6 sm:py-8 lg:py-12">
        <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20 animate-pulse">
          <div className="space-y-5">
            <div className="h-4 w-56 rounded bg-beige/70" />
            <div className="h-6 w-48 rounded-full bg-beige/70" />
            <div className="h-12 w-3/4 rounded bg-beige/70" />
            <div className="aspect-[16/8.5] min-h-[220px] w-full rounded-[28px] bg-beige/70" />
          </div>
          <div className="space-y-4">
            <div className="h-4 w-full rounded bg-beige/70" />
            <div className="h-4 w-5/6 rounded bg-beige/70" />
            <div className="h-4 w-4/6 rounded bg-beige/70" />
          </div>
        </div>
      </article>
    );
  }

  if (!post) {
    return (
      <section className="w-full py-16 sm:py-24">
        <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20 text-center space-y-4">
          <Heading firstText="Article not found" />
          <Description
            text={
              publicBlogDetailError ||
              "The article you are looking for is unavailable or does not exist."
            }
            className="mx-auto max-w-md"
          />
          <div className="pt-2">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
            >
              Back to all articles
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const categoryLabel =
    BLOG_CATEGORY_LABELS[post.category] || post.category || "Hive Journal";
  const dateLabel = formatBlogDate(post.createdAt);
  const readTimeLabel = post.readDuration
    ? `${post.readDuration} min read`
    : "";
  const metaParts = [dateLabel, readTimeLabel, "By Hive Hostels"].filter(
    Boolean
  );
  const imageUrl = post.image?.url || "";

  return (
    <article className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-20">
        {/* Header */}
        <ScrollReveal className="space-y-5">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: "Articles" },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5 text-[12px] sm:text-[14px] text-brown/75">
            <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-bold text-[#8A5A00]">
              {categoryLabel}
            </span>
            <span>{metaParts.join(" · ")}</span>
          </div>

          <Heading firstText={post.title} className="max-w-[60rem]" />

          {post.subtitle && (
            <Description text={post.subtitle} className="max-w-[48rem]" />
          )}

          {/* Hero Image */}
          {imageUrl && (
            <div className="relative aspect-[16/8.5] min-h-[220px] w-full overflow-hidden rounded-[28px] bg-beige/40">
              <Image
                src={imageUrl}
                alt={post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1280px"
              />
            </div>
          )}
        </ScrollReveal>

        {/* Body + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-[2.2fr_0.8fr] gap-10 lg:gap-40">
          {/* Article Content */}
          <ScrollReveal className="min-w-0 space-y-6">
            {post.description && (
              <RichTextRenderer
                content={post.description}
                className="text-sm sm:text-base leading-relaxed text-brown!"
              />
            )}

            <div className="border-t border-beige pt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-black transition-colors hover:text-[#8A5A00]"
              >
                <span aria-hidden="true">&larr;</span>
                Back to all articles
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Sticky Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal className="space-y-5">
              {/* Share Card */}
              <div className="rounded-3xl border border-beige bg-white p-5">
                <p className="font-unbounded text-[17px] font-bold text-black">
                  Share
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label={copied ? "Link copied" : "Copy link"}
                    title={copied ? "Copied!" : "Copy link"}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-beige bg-ivory text-black transition-colors hover:border-black hover:bg-yellow"
                  >
                    {copied ? (
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleShareLinkedIn}
                    aria-label="Share on LinkedIn"
                    title="Share on LinkedIn"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-beige bg-ivory text-black transition-colors hover:border-black hover:bg-yellow"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareX}
                    aria-label="Share on X"
                    title="Share on X"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-beige bg-ivory text-black transition-colors hover:border-black hover:bg-yellow"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Promo Card */}
              <div className="rounded-3xl bg-dark-brown p-6 text-white">
                <h3 className="font-unbounded text-[18px] sm:text-[20px] font-bold text-white">
                  Moving for college?
                </h3>
                <p className="mt-2 text-[14px] sm:text-[16px] leading-relaxed text-white/75">
                  19 Hive hostels near top colleges &mdash; meals, Wi-Fi and
                  laundry included.
                </p>
                <Link
                  href="/hostel-listing"
                  className="mt-2 sm:mt-3 inline-flex items-center justify-center rounded-full bg-yellow px-5 py-2.5 text-xs font-bold text-black transition-opacity hover:opacity-90"
                >
                  Find a hostel
                </Link>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </article>
  );
}
