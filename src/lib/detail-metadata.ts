import type { Metadata } from "next";
import connectToDatabase from "@/lib/mongodb";
import { generateSEO } from "@/lib/seo";
import { Blog } from "@/models/blog.model";
import { Hostel } from "@/models/hostel.model";

export async function getBlogDetailMetadata(slug: string): Promise<Metadata> {
  const normSlug = decodeURIComponent(slug || "").toLowerCase().trim();

  if (!normSlug) {
    return generateSEO({
      title: "Blog Not Found",
      description: "The requested article could not be found.",
      noIndex: true,
    });
  }

  try {
    await connectToDatabase();
    const blog = await Blog.findOne({ slug: normSlug, isActive: true })
      .select("title subtitle slug image metadata")
      .lean();

    if (!blog) {
      return generateSEO({
        title: "Blog Not Found",
        description: "The requested article could not be found.",
        noIndex: true,
      });
    }

    return generateSEO({
      title: blog.metadata?.title || blog.title,
      description: blog.metadata?.description || blog.subtitle,
      image: blog.image?.url,
      path: `/blog/${blog.slug}`,
      keywords: blog.metadata?.keywords,
      type: "article",
    });
  } catch {
    return generateSEO({
      title: "Blog",
      description:
        "Student living stories, city guides, and hostel tips from Hive.",
      path: `/blog/${normSlug}`,
      type: "article",
    });
  }
}

export async function getHostelDetailMetadata(slug: string): Promise<Metadata> {
  const normSlug = decodeURIComponent(slug || "").toLowerCase().trim();

  if (!normSlug) {
    return generateSEO({
      title: "Hostel Not Found",
      description: "The requested hostel could not be found.",
      noIndex: true,
    });
  }

  try {
    await connectToDatabase();
    const hostel = await Hostel.findOne({ slug: normSlug, isActive: true })
      .select("title subtitle slug frontImage metadata")
      .lean();

    if (!hostel) {
      return generateSEO({
        title: "Hostel Not Found",
        description: "The requested hostel could not be found.",
        noIndex: true,
      });
    }

    return generateSEO({
      title: hostel.metadata?.title || hostel.title,
      description: hostel.metadata?.description || hostel.subtitle,
      image: hostel.frontImage?.url,
      path: `/hostel-detail/${hostel.slug}`,
      keywords: hostel.metadata?.keywords,
    });
  } catch {
    return generateSEO({
      title: "Hostel Details",
      description:
        "Explore furnished student residences with meals, Wi-Fi, housekeeping, and 24/7 security at Hive.",
      path: `/hostel-detail/${normSlug}`,
    });
  }
}

