import { create } from "zustand";
import { apiFetchJson, buildQueryString } from "@/lib/admin-api-helpers";
import type { PaginationMeta } from "@/types/general.types";
import type {
  HostelQueryParams,
  PaginatedHostelsResult,
  PublicHostelQueryParams,
  PublicHostelsResult,
  SafeHostel,
  UpdateHostelInput,
} from "@/types/hostel.types";

export interface HostelState {
  // Admin Hostel Module State
  hostels: SafeHostel[];
  hostelsPagination: PaginationMeta | null;
  isLoadingHostels: boolean;
  hostelsError: string | null;

  // Public Hostel Module State
  publicHostels: SafeHostel[];
  publicHostelsMeta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  } | null;
  isLoadingPublicHostels: boolean;
  publicHostelsError: string | null;

  // Latest Hostel Module State (Limit 6)
  latestHostels: SafeHostel[];
  isLoadingLatestHostels: boolean;
  latestHostelsError: string | null;

  // Public Hostel Detail State
  publicHostelDetail: SafeHostel | null;
  isLoadingPublicHostelDetail: boolean;
  publicHostelDetailError: string | null;

  // Related Hostel Module State
  relatedHostels: SafeHostel[];
  isLoadingRelatedHostels: boolean;
  relatedHostelsError: string | null;

  // Global Mutation State
  isMutating: boolean;
  error: string | null;

  // Admin Hostel Actions
  fetchHostels: (
    params?: Partial<HostelQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PaginatedHostelsResult; message?: string }>;
  getHostelById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeHostel; message?: string }>;
  createHostel: (
    input: FormData
  ) => Promise<{ success: boolean; data?: SafeHostel; message?: string }>;
  updateHostel: (
    id: string,
    input: UpdateHostelInput | FormData
  ) => Promise<{ success: boolean; data?: SafeHostel; message?: string }>;
  deleteHostel: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;

  // Public Hostel Actions
  fetchPublicHostels: (
    params?: Partial<PublicHostelQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PublicHostelsResult; message?: string }>;
  fetchLatestHostels: (
    params?: Partial<PublicHostelQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PublicHostelsResult; message?: string }>;
  getPublicHostelBySlug: (
    slug: string,
    force?: boolean
  ) => Promise<{ success: boolean; data?: SafeHostel; message?: string }>;
  fetchRelatedHostels: (
    slug: string,
    limit?: number,
    force?: boolean
  ) => Promise<{ success: boolean; data?: SafeHostel[]; message?: string }>;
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

export const useHostelStore = create<HostelState>((set, get) => ({
  // Admin Hostel Module State
  hostels: [],
  hostelsPagination: null,
  isLoadingHostels: false,
  hostelsError: null,

  // Public Hostel Module State
  publicHostels: [],
  publicHostelsMeta: null,
  isLoadingPublicHostels: false,
  publicHostelsError: null,

  // Latest Hostel Module State (Limit 6)
  latestHostels: [],
  isLoadingLatestHostels: false,
  latestHostelsError: null,

  // Public Hostel Detail State
  publicHostelDetail: null,
  isLoadingPublicHostelDetail: false,
  publicHostelDetailError: null,

  // Related Hostel Module State
  relatedHostels: [],
  isLoadingRelatedHostels: false,
  relatedHostelsError: null,

  // Global Mutation State
  isMutating: false,
  error: null,

  // ============================================================================
  // Admin Hostel Actions
  // ============================================================================

  fetchHostels: async (params = {}, force = false) => {
    const key = `hostels_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PaginatedHostelsResult;
        message?: string;
      }>;
    }

    set({ isLoadingHostels: true, hostelsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PaginatedHostelsResult>(
          `/api/admin/hostels${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            hostels: res.data.items,
            hostelsPagination: res.data.pagination,
            isLoadingHostels: false,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load hostels.";
        set({ isLoadingHostels: false, hostelsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load hostels right now.";
        set({ isLoadingHostels: false, hostelsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  // ============================================================================
  // Public Hostel Actions
  // ============================================================================

  fetchPublicHostels: async (params = {}, force = false) => {
    const key = `public_hostels_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PublicHostelsResult;
        message?: string;
      }>;
    }

    set({ isLoadingPublicHostels: true, publicHostelsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PublicHostelsResult>(
          `/api/hostels${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            publicHostels: res.data.items,
            publicHostelsMeta: {
              total: res.data.total,
              page: res.data.page,
              limit: res.data.limit,
              totalPages: res.data.totalPages,
            },
            isLoadingPublicHostels: false,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load public hostels.";
        set({ isLoadingPublicHostels: false, publicHostelsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load public hostels right now.";
        set({ isLoadingPublicHostels: false, publicHostelsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  fetchLatestHostels: async (params = { limit: 6 }, force = false) => {
    const mergedParams: Partial<PublicHostelQueryParams> = {
      ...params,
      limit: Math.min(6, Math.max(1, params.limit ?? 6)),
    };
    const key = `latest_hostels_${JSON.stringify(mergedParams)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PublicHostelsResult;
        message?: string;
      }>;
    }

    set({ isLoadingLatestHostels: true, latestHostelsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PublicHostelsResult>(
          `/api/hostels${buildQueryString(mergedParams as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            latestHostels: res.data.items.slice(0, 6),
            isLoadingLatestHostels: false,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load latest hostels.";
        set({ isLoadingLatestHostels: false, latestHostelsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load latest hostels right now.";
        set({ isLoadingLatestHostels: false, latestHostelsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  getPublicHostelBySlug: async (slug: string, force = false) => {
    const cleanSlug = slug.trim();
    const key = `public_hostel_slug_${cleanSlug}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: SafeHostel;
        message?: string;
      }>;
    }

    set({
      isLoadingPublicHostelDetail: true,
      publicHostelDetailError: null,
      ...(force || get().publicHostelDetail?.slug !== cleanSlug
        ? { publicHostelDetail: null }
        : {}),
    });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<{ hostel: SafeHostel }>(
          `/api/hostels/${encodeURIComponent(cleanSlug)}`
        );
        if (res.success && res.data?.hostel) {
          set({
            publicHostelDetail: res.data.hostel,
            isLoadingPublicHostelDetail: false,
            publicHostelDetailError: null,
          });
          return { success: true, data: res.data.hostel };
        }
        const msg = res.message || "Hostel not found.";
        set({
          publicHostelDetail: null,
          isLoadingPublicHostelDetail: false,
          publicHostelDetailError: msg,
        });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load hostel details right now.";
        set({
          publicHostelDetail: null,
          isLoadingPublicHostelDetail: false,
          publicHostelDetailError: msg,
        });
        return { success: false, message: msg };
      }
    });
  },

  fetchRelatedHostels: async (slug: string, limit = 3, force = false) => {
    const cleanSlug = slug.trim();
    const key = `related_hostels_${cleanSlug}_${limit}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: SafeHostel[];
        message?: string;
      }>;
    }

    set({ isLoadingRelatedHostels: true, relatedHostelsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<{ items: SafeHostel[] }>(
          `/api/hostels/${encodeURIComponent(cleanSlug)}/related${buildQueryString({ limit })}`
        );
        if (res.success && res.data) {
          set({
            relatedHostels: res.data.items,
            isLoadingRelatedHostels: false,
            relatedHostelsError: null,
          });
          return { success: true, data: res.data.items };
        }
        const msg = res.message || "Failed to load related hostels.";
        set({
          relatedHostels: [],
          isLoadingRelatedHostels: false,
          relatedHostelsError: msg,
        });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load related hostels right now.";
        set({
          relatedHostels: [],
          isLoadingRelatedHostels: false,
          relatedHostelsError: msg,
        });
        return { success: false, message: msg };
      }
    });
  },

  getHostelById: async (id: string) => {
    try {
      const res = await apiFetchJson<{ hostel: SafeHostel }>(
        `/api/admin/hostels/${id}`
      );
      if (res.success && res.data?.hostel) {
        return { success: true, data: res.data.hostel };
      }
      return { success: false, message: res.message || "Hostel not found." };
    } catch {
      return { success: false, message: "Unable to load hostel details." };
    }
  },

  createHostel: async (input: FormData) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ hostel: SafeHostel }>(
        "/api/admin/hostels",
        {
          method: "POST",
          data: input,
        }
      );
      if (res.success && res.data?.hostel) {
        const created = res.data.hostel;
        const currentPagination = get().hostelsPagination;
        set((state) => ({
          hostels: [created, ...state.hostels],
          hostelsPagination: currentPagination
            ? { ...currentPagination, total: currentPagination.total + 1 }
            : null,
          isMutating: false,
        }));
        return { success: true, data: created };
      }
      const msg = res.message || "Failed to create hostel.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to create hostel right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  updateHostel: async (id: string, input: UpdateHostelInput | FormData) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ hostel: SafeHostel }>(
        `/api/admin/hostels/${id}`,
        {
          method: "PATCH",
          data: input,
        }
      );
      if (res.success && res.data?.hostel) {
        const updated = res.data.hostel;
        set((state) => ({
          hostels: state.hostels.map((h) => (h.id === id ? updated : h)),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update hostel.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update hostel right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteHostel: async (id: string) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(
        `/api/admin/hostels/${id}`,
        { method: "DELETE" }
      );
      if (res.success) {
        const currentPagination = get().hostelsPagination;
        set((state) => ({
          hostels: state.hostels.filter((h) => h.id !== id),
          hostelsPagination: currentPagination
            ? {
                ...currentPagination,
                total: Math.max(0, currentPagination.total - 1),
              }
            : null,
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete hostel.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete hostel right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },
}));
