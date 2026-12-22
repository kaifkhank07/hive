"use client";

import React, { useEffect, useState } from "react";
import { useContentStore } from "@/store/useContentStore";
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_LABELS,
  type BlogCategory,
  type SafeBlog,
} from "@/types/blog.types";
import { getMediaUrl } from "@/lib/media";
import { Btn, FormField, TextInput } from "../ui/AdminUI";
import RichTextEditor, { isQuillEmpty } from "../ui/RichTextEditor";
import Icon from "../ui/AdminIcons";

export interface BlogFormProps {
  blog?: SafeBlog | null;
  onCancel: () => void;
  onSuccess: (savedBlog: SafeBlog) => void;
}

export default function BlogForm({ blog, onCancel, onSuccess }: BlogFormProps) {
  const isEdit = Boolean(blog);
  const { createBlog, updateBlog } = useContentStore();

  const [title, setTitle] = useState(blog?.title || "");
  const [subtitle, setSubtitle] = useState(blog?.subtitle || "");
  const [description, setDescription] = useState(blog?.description || "");
  const [category, setCategory] = useState<BlogCategory>(
    blog?.category || "city guides"
  );
  const [readDuration, setReadDuration] = useState<number>(
    blog?.readDuration || 5
  );
  const [isActive, setIsActive] = useState<boolean>(blog?.isActive ?? true);

  const existingImageUrl = getMediaUrl(blog?.image?.url || blog?.image?.publickey);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [showSeo, setShowSeo] = useState(
    Boolean(
      blog?.metadata?.title ||
        blog?.metadata?.description ||
        (blog?.metadata?.keywords && blog.metadata.keywords.length > 0)
    )
  );
  const [metaTitle, setMetaTitle] = useState(blog?.metadata?.title || "");
  const [metaDescription, setMetaDescription] = useState(
    blog?.metadata?.description || ""
  );
  const [metaKeywordsInput, setMetaKeywordsInput] = useState(
    blog?.metadata?.keywords?.join(", ") || ""
  );

  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setClientErrors((prev) => ({
        ...prev,
        image: "Only image files (JPEG, PNG, WebP, GIF, SVG) are allowed.",
      }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setClientErrors((prev) => ({
        ...prev,
        image: "Image size must be less than 10MB.",
      }));
      return;
    }

    setClientErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveSelectedImage = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!title.trim()) {
      errors.title = "Blog title is required.";
    } else if (title.trim().length > 200) {
      errors.title = "Title cannot exceed 200 characters.";
    }

    if (subtitle.trim().length > 300) {
      errors.subtitle = "Subtitle cannot exceed 300 characters.";
    }

    if (!isEdit && !selectedFile) {
      errors.image = "A cover image is required for blog posts.";
    }

    if (!readDuration || readDuration < 1 || readDuration > 180) {
      errors.readDuration = "Read duration must be between 1 and 180 minutes.";
    }

    if (isQuillEmpty(description)) {
      errors.description = "Blog content is required.";
    }

    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title.trim());
    if (subtitle.trim()) {
      formData.append("subtitle", subtitle.trim());
    }
    formData.append("description", description.trim());
    formData.append("category", category);
    formData.append("readDuration", String(readDuration));
    formData.append("isActive", String(isActive));

    if (selectedFile) {
      formData.append("image", selectedFile);
    }

    const keywords = metaKeywordsInput
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    if (metaTitle.trim() || metaDescription.trim() || keywords.length > 0) {
      formData.append(
        "metadata",
        JSON.stringify({
          title: metaTitle.trim() || undefined,
          description: metaDescription.trim() || undefined,
          keywords: keywords.length > 0 ? keywords : undefined,
        })
      );
    }

    const res =
      isEdit && blog
        ? await updateBlog(blog.id, formData)
        : await createBlog(formData);

    setIsSubmitting(false);

    if (res.success && res.data) {
      if (!isEdit) {
        setTitle("");
        setSubtitle("");
        setDescription("");
        setCategory("city guides");
        setReadDuration(5);
        setIsActive(true);
        setSelectedFile(null);
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
          setPreviewUrl(null);
        }
        setMetaTitle("");
        setMetaDescription("");
        setMetaKeywordsInput("");
        setShowSeo(false);
        setClientErrors({});
        setApiError(null);
      }
      onSuccess(res.data);
    } else {
      setApiError(
        res.message ||
          `Failed to ${isEdit ? "update" : "publish"} blog post.`
      );
    }
  };

  const activeImagePreview = previewUrl || existingImageUrl;

  return (
    <div className="w-full space-y-4 mx-auto pb-10">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
      >
        <Icon name="chevLeft" size={14} />
        <span>Back to Articles</span>
      </button>

      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-700 flex items-center justify-center shrink-0">
              <Icon name="fileText" size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                {isEdit ? "Edit Blog Post" : "Write New Blog Post"}
              </h2>
              <p className="text-xs text-slate-500">
                {isEdit
                  ? "Update article content, cover image, or SEO metadata."
                  : "Publish a new article with S3 cover image storage."}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {apiError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {apiError}
            </div>
          )}

          <FormField
            label={isEdit ? "Cover Image" : "Cover Image *"}
            hint="High-resolution banner for the article (JPEG, PNG, WebP up to 10MB)."
            error={clientErrors.image}
          >
            {activeImagePreview ? (
              <div className="relative w-full h-44 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeImagePreview}
                  alt="Cover Preview"
                  className="w-full h-full object-cover"
                />
                {previewUrl ? (
                  <button
                    type="button"
                    onClick={handleRemoveSelectedImage}
                    disabled={isSubmitting}
                    className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Icon name="x" size={12} />
                    <span>Remove Image</span>
                  </button>
                ) : (
                  <label className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 transition cursor-pointer">
                    <Icon name="card" size={12} />
                    <span>Replace Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={isSubmitting}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            ) : (
              <label className="border-2 border-dashed border-slate-200 hover:border-amber-400 hover:bg-amber-50/20 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors group">
                <div className="w-11 h-11 rounded-xl bg-slate-100 group-hover:bg-amber-100 text-slate-400 group-hover:text-amber-600 flex items-center justify-center transition-colors">
                  <Icon name="card" size={20} />
                </div>
                <div className="text-xs text-center">
                  <span className="font-bold text-amber-600">
                    Click to upload cover image
                  </span>
                  <p className="text-slate-400 mt-0.5 text-[11px]">
                    PNG, JPG or WebP (max 10MB)
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={isSubmitting}
                  className="hidden"
                />
              </label>
            )}
          </FormField>

          <FormField
            label="Article Title *"
            hint="Clear, engaging title for the blog post."
            error={clientErrors.title}
          >
            <TextInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Hustles of the Student Life"
              error={Boolean(clientErrors.title)}
              disabled={isSubmitting}
              maxLength={200}
            />
          </FormField>

          <FormField
            label="Subtitle / Summary (Optional)"
            hint="Short preview description displayed on article cards."
            error={clientErrors.subtitle}
          >
            <TextInput
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. A comprehensive guide for students moving into co-living spaces."
              error={Boolean(clientErrors.subtitle)}
              disabled={isSubmitting}
              maxLength={300}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Category *"
              hint="Select the single category for this post."
            >
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BlogCategory)}
                disabled={isSubmitting}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400/20 focus:border-slate-400 cursor-pointer"
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {BLOG_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="Read Duration (in minutes) *"
              hint="Estimated reading time in minutes."
              error={clientErrors.readDuration}
            >
              <TextInput
                type="number"
                min={1}
                max={180}
                value={String(readDuration)}
                onChange={(e) =>
                  setReadDuration(Math.max(1, parseInt(e.target.value || "1", 10)))
                }
                error={Boolean(clientErrors.readDuration)}
                disabled={isSubmitting}
              />
            </FormField>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-slate-800">
                Publish Immediately (Active)
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                When enabled, this article will be visible on the public blogs page.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                disabled={isSubmitting}
                className="sr-only peer"
              />
              <div className="w-10 h-5 bg-slate-300 peer-checked:bg-emerald-500 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
            </label>
          </div>

          <FormField label="Article Content *" error={clientErrors.description}>
            <RichTextEditor
              value={description}
              onChange={setDescription}
              error={Boolean(clientErrors.description)}
              disabled={isSubmitting}
              minHeight="260px"
            />
          </FormField>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSeo((s) => !s)}
              className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100/70 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <span>SEO Metadata (Optional)</span>
              <span>{showSeo ? "Hide" : "Show"}</span>
            </button>
            {showSeo && (
              <div className="p-4 space-y-3 bg-white border-t border-slate-100">
                <FormField label="Meta Title">
                  <TextInput
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    placeholder="SEO title"
                  />
                </FormField>
                <FormField label="Meta Description">
                  <TextInput
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder="SEO summary"
                  />
                </FormField>
                <FormField label="Keywords (comma separated)">
                  <TextInput
                    value={metaKeywordsInput}
                    onChange={(e) => setMetaKeywordsInput(e.target.value)}
                    placeholder="student hostels, college life, mumbai"
                  />
                </FormField>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Btn
              variant="ghost"
              size="md"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Btn>
            <Btn type="submit" variant="brand" size="md" disabled={isSubmitting}>
              <span>
                {isSubmitting
                  ? isEdit
                    ? "Saving…"
                    : "Publishing…"
                  : isEdit
                  ? "Save Changes"
                  : "Publish Post"}
              </span>
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
}
