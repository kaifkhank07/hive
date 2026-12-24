import { create } from "zustand";
import { apiFetchJson, buildQueryString } from "@/lib/admin-api-helpers";
import type {
  BlogQueryParams,
  PaginatedBlogsResult,
  PublicBlogQueryParams,
  PublicBlogsResult,
  SafeBlog,
  UpdateBlogInput,
} from "@/types/blog.types";
import type { ApiResponse, PaginationMeta } from "@/types/general.types";

export interface ContentState {
  // Blog Module State
  blogs: SafeBlog[];
  blogsPagination: PaginationMeta | null;
  isLoadingBlogs: boolean;
  blogsError: string | null;

  // Public Blog Module State
  publicBlogs: SafeBlog[];
  publicBlogsPagination: PaginationMeta | null;
  isLoadingPublicBlogs: boolean;
  publicBlogsError: string | null;

  // Latest Blog Module State (Limit 3)
  latestBlogs: SafeBlog[];
  latestBlogsPagination: PaginationMeta | null;
  isLoadingLatestBlogs: boolean;
  latestBlogsError: string | null;

  // Public Blog Detail State
  publicBlogDetail: SafeBlog | null;
  isLoadingPublicBlogDetail: boolean;
  publicBlogDetailError: string | null;

  // Related Blog Module State
  relatedBlogs: SafeBlog[];
  isLoadingRelatedBlogs: boolean;
  relatedBlogsError: string | null;

  // Global Mutation State
  isMutating: boolean;
  error: string | null;

  // General Actions
  clearErrors: () => void;

  // Blog Actions
  fetchBlogs: (
    params?: Partial<BlogQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PaginatedBlogsResult; message?: string }>;
  fetchPublicBlogs: (
    params?: Partial<PublicBlogQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PublicBlogsResult; message?: string }>;
  fetchLatestBlogs: (
    params?: Partial<PublicBlogQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PublicBlogsResult; message?: string }>;
  getPublicBlogBySlug: (
    slug: string,
    force?: boolean
  ) => Promise<{ success: boolean; data?: SafeBlog; message?: string }>;
  fetchRelatedBlogs: (
    slug: string,
    limit?: number,
    force?: boolean
  ) => Promise<{ success: boolean; data?: SafeBlog[]; message?: string }>;
  getBlogById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeBlog; message?: string }>;
  createBlog: (
    input: FormData
  ) => Promise<{ success: boolean; data?: SafeBlog; message?: string }>;
  updateBlog: (
    id: string,
    input: UpdateBlogInput | FormData
  ) => Promise<{ success: boolean; data?: SafeBlog; message?: string }>;
  deleteBlog: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;
}

const inFlightRequests = new Map<string, Promise<unknown>>();

function getInFlight<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlightRequests.get(key);
  if (existing) {
    return existing as Promise<T>;
  }
  const promise = fn().finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);
  return promise;
}

// ============================================================================
// Public Blog API Helper (Axios)
// ============================================================================

async function fetchPublicBlogsApi(
  params: Partial<PublicBlogQueryParams> = {}
): Promise<ApiResponse<PublicBlogsResult>> {
  return apiFetchJson<PublicBlogsResult>(
    `/api/blogs${buildQueryString(params as Record<string, unknown>)}`
  );
}

export const useContentStore = create<ContentState>((set, get) => ({
  blogs: [],
  blogsPagination: null,
  isLoadingBlogs: false,
  blogsError: null,

  publicBlogs: [],
  publicBlogsPagination: null,
  isLoadingPublicBlogs: false,
  publicBlogsError: null,

  latestBlogs: [],
  latestBlogsPagination: null,
  isLoadingLatestBlogs: false,
  latestBlogsError: null,

  publicBlogDetail: null,
  isLoadingPublicBlogDetail: false,
  publicBlogDetailError: null,

  relatedBlogs: [],
  isLoadingRelatedBlogs: false,
  relatedBlogsError: null,

  isMutating: false,
  error: null,

  clearErrors: () =>
    set({
      error: null,
      blogsError: null,
      publicBlogsError: null,
      latestBlogsError: null,
      publicBlogDetailError: null,
      relatedBlogsError: null,
    }),

  fetchBlogs: async (params = {}, force = false) => {
    const key = `blogs_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PaginatedBlogsResult;
        message?: string;
      }>;
    }

    set({ isLoadingBlogs: true, blogsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PaginatedBlogsResult>(
          `/api/admin/blogs${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            blogs: res.data.items,
            blogsPagination: res.data.pagination,
            isLoadingBlogs: false,
            blogsError: null,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load blogs.";
        set({ isLoadingBlogs: false, blogsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load blogs right now.";
        set({ isLoadingBlogs: false, blogsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  fetchPublicBlogs: async (params = {}, force = false) => {
    const key = `public_blogs_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PublicBlogsResult;
        message?: string;
      }>;
    }

    set({ isLoadingPublicBlogs: true, publicBlogsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await fetchPublicBlogsApi(params);
        if (res.success && res.data) {
          set({
            publicBlogs: res.data.items,
            publicBlogsPagination: res.data.pagination ?? null,
            isLoadingPublicBlogs: false,
            publicBlogsError: null,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load public blogs.";
        set({ isLoadingPublicBlogs: false, publicBlogsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load public blogs right now.";
        set({ isLoadingPublicBlogs: false, publicBlogsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  fetchLatestBlogs: async (params = { limit: 3 }, force = false) => {
    const mergedParams = { limit: 3, ...params };
    const key = `latest_blogs_${JSON.stringify(mergedParams)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PublicBlogsResult;
        message?: string;
      }>;
    }

    set({ isLoadingLatestBlogs: true, latestBlogsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await fetchPublicBlogsApi(mergedParams);
        if (res.success && res.data) {
          set({
            latestBlogs: res.data.items,
            latestBlogsPagination: res.data.pagination ?? null,
            isLoadingLatestBlogs: false,
            latestBlogsError: null,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load latest blogs.";
        set({ isLoadingLatestBlogs: false, latestBlogsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load latest blogs right now.";
        set({ isLoadingLatestBlogs: false, latestBlogsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  getPublicBlogBySlug: async (slug: string, force = false) => {
    const cleanSlug = slug.trim();
    const key = `public_blog_slug_${cleanSlug}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: SafeBlog;
        message?: string;
      }>;
    }

    set({
      isLoadingPublicBlogDetail: true,
      publicBlogDetailError: null,
      ...(force || get().publicBlogDetail?.slug !== cleanSlug
        ? { publicBlogDetail: null }
        : {}),
    });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<{ blog: SafeBlog }>(
          `/api/blogs/${encodeURIComponent(cleanSlug)}`
        );
        if (res.success && res.data?.blog) {
          set({
            publicBlogDetail: res.data.blog,
            isLoadingPublicBlogDetail: false,
            publicBlogDetailError: null,
          });
          return { success: true, data: res.data.blog };
        }
        const msg = res.message || "Blog post not found.";
        set({
          publicBlogDetail: null,
          isLoadingPublicBlogDetail: false,
          publicBlogDetailError: msg,
        });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load blog post.";
        set({
          publicBlogDetail: null,
          isLoadingPublicBlogDetail: false,
          publicBlogDetailError: msg,
        });
        return { success: false, message: msg };
      }
    });
  },

  fetchRelatedBlogs: async (slug: string, limit = 3, force = false) => {
    const cleanSlug = slug.trim();
    const key = `related_blogs_${cleanSlug}_${limit}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: SafeBlog[];
        message?: string;
      }>;
    }

    set({ isLoadingRelatedBlogs: true, relatedBlogsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<{ items: SafeBlog[] }>(
          `/api/blogs/${encodeURIComponent(cleanSlug)}/related${buildQueryString({ limit })}`
        );
        if (res.success && res.data) {
          set({
            relatedBlogs: res.data.items,
            isLoadingRelatedBlogs: false,
            relatedBlogsError: null,
          });
          return { success: true, data: res.data.items };
        }
        const msg = res.message || "Failed to load related blogs.";
        set({
          relatedBlogs: [],
          isLoadingRelatedBlogs: false,
          relatedBlogsError: msg,
        });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load related blogs right now.";
        set({
          relatedBlogs: [],
          isLoadingRelatedBlogs: false,
          relatedBlogsError: msg,
        });
        return { success: false, message: msg };
      }
    });
  },

  getBlogById: async (id: string) => {
    try {
      const res = await apiFetchJson<{ blog: SafeBlog }>(`/api/admin/blogs/${id}`);
      if (res.success && res.data?.blog) {
        return { success: true, data: res.data.blog };
      }
      return { success: false, message: res.message || "Blog not found." };
    } catch {
      return { success: false, message: "Unable to load blog details." };
    }
  },

  createBlog: async (input: FormData) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ blog: SafeBlog }>("/api/admin/blogs", {
        method: "POST",
        data: input,
      });
      if (res.success && res.data?.blog) {
        const created = res.data.blog;
        const currentPagination = get().blogsPagination;
        set((state) => ({
          blogs: [created, ...state.blogs],
          blogsPagination: currentPagination
            ? { ...currentPagination, total: currentPagination.total + 1 }
            : null,
          isMutating: false,
        }));
        return { success: true, data: created };
      }
      const msg = res.message || "Failed to create blog.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to create blog right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  updateBlog: async (id: string, input: UpdateBlogInput | FormData) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ blog: SafeBlog }>(
        `/api/admin/blogs/${id}`,
        {
          method: "PATCH",
          data: input,
        }
      );
      if (res.success && res.data?.blog) {
        const updated = res.data.blog;
        set((state) => ({
          blogs: state.blogs.map((b) => (b.id === id ? updated : b)),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update blog.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update blog right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteBlog: async (id: string) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(`/api/admin/blogs/${id}`, {
        method: "DELETE",
      });
      if (res.success) {
        const currentPagination = get().blogsPagination;
        set((state) => ({
          blogs: state.blogs.filter((b) => b.id !== id),
          blogsPagination: currentPagination
            ? {
                ...currentPagination,
                total: Math.max(0, currentPagination.total - 1),
              }
            : null,
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete blog.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete blog right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },
}));
