"use client";

import React, { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContentStore } from "@/store/useContentStore";
import type { SafeBlog } from "@/types/blog.types";
import BlogDetails from "@/components/admin/blog/BlogDetails";
import DeleteBlog from "@/components/admin/blog/DeleteBlog";
import { Btn, Card } from "@/components/admin/ui/AdminUI";
import Icon from "@/components/admin/ui/AdminIcons";

export default function AdminBlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getBlogById } = useContentStore();

  const [blog, setBlog] = useState<SafeBlog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadBlog = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await getBlogById(id);
    if (res.success && res.data) {
      setBlog(res.data);
    } else {
      setError(res.message || "Article not found.");
    }
    setLoading(false);
  }, [id, getBlogById]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadBlog();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadBlog]);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
        <span className="inline-block animate-spin text-amber-500">
          <Icon name="refresh" size={24} />
        </span>
        <span className="text-xs font-semibold">Loading article details…</span>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="max-w-xl mx-auto py-12">
        <Card className="text-center p-8 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Article Not Found
          </h3>
          <p className="text-xs text-slate-500">
            {error || "The requested article could not be loaded."}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/admin/blogs">
              <Btn variant="ghost" size="sm">
                Back to Articles
              </Btn>
            </Link>
            <Btn variant="brand" size="sm" onClick={loadBlog}>
              Retry
            </Btn>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <>
      <BlogDetails
        blog={blog}
        onBack={() => router.push("/admin/blogs")}
        onEdit={() => router.push(`/admin/blogs/${id}/edit`)}
        onDelete={() => setDeleting(true)}
      />
      <DeleteBlog
        open={deleting}
        blog={blog}
        onClose={() => setDeleting(false)}
        onSuccess={() => router.push("/admin/blogs")}
      />
    </>
  );
}
