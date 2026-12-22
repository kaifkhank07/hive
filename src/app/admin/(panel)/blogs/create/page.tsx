"use client";

import React from "react";
import { useRouter } from "next/navigation";
import BlogForm from "@/components/admin/blog/BlogForm";

export default function AdminBlogCreatePage() {
  const router = useRouter();

  return (
    <BlogForm
      onCancel={() => router.push("/admin/blogs")}
      onSuccess={() => router.push("/admin/blogs")}
    />
  );
}
