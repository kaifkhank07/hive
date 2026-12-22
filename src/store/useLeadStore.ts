import { create } from "zustand";
import { apiFetchJson, buildQueryString } from "@/lib/admin-api-helpers";
import type { PaginationMeta } from "@/types/general.types";
import type {
  SafeBookedVisit,
  CreateBookedVisitInput,
  UpdateBookedVisitInput,
  BookedVisitQueryParams,
  PaginatedBookedVisitsResult,
} from "@/types/booked-visit.types";
import type {
  SafeEnquiry,
  CreateEnquiryInput,
  UpdateEnquiryInput,
  EnquiryQueryParams,
  PaginatedEnquiriesResult,
} from "@/types/enquiry.types";

export interface LeadState {
  // Admin Booked Visit Module State
  bookedVisits: SafeBookedVisit[];
  bookedVisitsPagination: PaginationMeta | null;
  isLoadingBookedVisits: boolean;
  bookedVisitsError: string | null;

  // Admin Enquiry Module State
  enquiries: SafeEnquiry[];
  enquiriesPagination: PaginationMeta | null;
  isLoadingEnquiries: boolean;
  enquiriesError: string | null;

  // Global Mutation State
  isMutating: boolean;
  error: string | null;

  // Admin Booked Visit Actions
  fetchBookedVisits: (
    params?: Partial<BookedVisitQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PaginatedBookedVisitsResult; message?: string }>;
  getBookedVisitById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeBookedVisit; message?: string }>;
  createBookedVisit: (
    input: CreateBookedVisitInput
  ) => Promise<{ success: boolean; data?: SafeBookedVisit; message?: string }>;
  updateBookedVisit: (
    id: string,
    input: UpdateBookedVisitInput
  ) => Promise<{ success: boolean; data?: SafeBookedVisit; message?: string }>;
  deleteBookedVisit: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;

  // Public Booked Visit Actions
  createPublicBookedVisit: (
    input: Omit<CreateBookedVisitInput, "status">
  ) => Promise<{ success: boolean; data?: SafeBookedVisit; message?: string }>;

  // Admin Enquiry Actions
  fetchEnquiries: (
    params?: Partial<EnquiryQueryParams>,
    force?: boolean
  ) => Promise<{ success: boolean; data?: PaginatedEnquiriesResult; message?: string }>;
  getEnquiryById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeEnquiry; message?: string }>;
  createEnquiry: (
    input: CreateEnquiryInput
  ) => Promise<{ success: boolean; data?: SafeEnquiry; message?: string }>;
  updateEnquiry: (
    id: string,
    input: UpdateEnquiryInput
  ) => Promise<{ success: boolean; data?: SafeEnquiry; message?: string }>;
  deleteEnquiry: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;

  // Public Enquiry Actions
  createPublicEnquiry: (
    input: Omit<CreateEnquiryInput, "status">
  ) => Promise<{ success: boolean; data?: SafeEnquiry; message?: string }>;
}

const inFlightRequests = new Map<string, Promise<unknown>>();

function getInFlight<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlightRequests.get(key);
  if (existing) return existing as Promise<T>;
  const promise = fn().finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);
  return promise;
}

export const useLeadStore = create<LeadState>((set, get) => ({
  // Admin Booked Visit Module State
  bookedVisits: [],
  bookedVisitsPagination: null,
  isLoadingBookedVisits: false,
  bookedVisitsError: null,

  // Admin Enquiry Module State
  enquiries: [],
  enquiriesPagination: null,
  isLoadingEnquiries: false,
  enquiriesError: null,

  // Global Mutation State
  isMutating: false,
  error: null,

  // ============================================================================
  // Admin Booked Visit Actions
  // ============================================================================

  fetchBookedVisits: async (params = {}, force = false) => {
    const key = `bookedVisits_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PaginatedBookedVisitsResult;
        message?: string;
      }>;
    }

    set({ isLoadingBookedVisits: true, bookedVisitsError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PaginatedBookedVisitsResult>(
          `/api/admin/booked-visits${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            bookedVisits: res.data.items,
            bookedVisitsPagination: res.data.pagination,
            isLoadingBookedVisits: false,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load booked visits.";
        set({ isLoadingBookedVisits: false, bookedVisitsError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load booked visits right now.";
        set({ isLoadingBookedVisits: false, bookedVisitsError: msg });
        return { success: false, message: msg };
      }
    });
  },

  getBookedVisitById: async (id: string) => {
    try {
      const res = await apiFetchJson<{ bookedVisit: SafeBookedVisit }>(
        `/api/admin/booked-visits/${id}`
      );
      if (res.success && res.data?.bookedVisit) {
        return { success: true, data: res.data.bookedVisit };
      }
      return { success: false, message: res.message || "Booked visit not found." };
    } catch {
      return { success: false, message: "Unable to load booked visit details." };
    }
  },

  createBookedVisit: async (input: CreateBookedVisitInput) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ bookedVisit: SafeBookedVisit }>(
        "/api/admin/booked-visits",
        {
          method: "POST",
          data: input,
        }
      );
      if (res.success && res.data?.bookedVisit) {
        const created = res.data.bookedVisit;
        const currentPagination = get().bookedVisitsPagination;
        set((state) => ({
          bookedVisits: [created, ...state.bookedVisits],
          bookedVisitsPagination: currentPagination
            ? { ...currentPagination, total: currentPagination.total + 1 }
            : null,
          isMutating: false,
        }));
        return { success: true, data: created };
      }
      const msg = res.message || "Failed to create booked visit.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to create booked visit right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  updateBookedVisit: async (id: string, input: UpdateBookedVisitInput) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ bookedVisit: SafeBookedVisit }>(
        `/api/admin/booked-visits/${id}`,
        {
          method: "PATCH",
          data: input,
        }
      );
      if (res.success && res.data?.bookedVisit) {
        const updated = res.data.bookedVisit;
        set((state) => ({
          bookedVisits: state.bookedVisits.map((v) => (v.id === id ? updated : v)),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update booked visit.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update booked visit right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteBookedVisit: async (id: string) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(
        `/api/admin/booked-visits/${id}`,
        { method: "DELETE" }
      );
      if (res.success) {
        const currentPagination = get().bookedVisitsPagination;
        set((state) => ({
          bookedVisits: state.bookedVisits.filter((v) => v.id !== id),
          bookedVisitsPagination: currentPagination
            ? { ...currentPagination, total: Math.max(0, currentPagination.total - 1) }
            : null,
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete booked visit.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete booked visit right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  // ============================================================================
  // Admin Enquiry Actions
  // ============================================================================

  fetchEnquiries: async (params = {}, force = false) => {
    const key = `enquiries_${JSON.stringify(params)}`;
    if (!force && inFlightRequests.has(key)) {
      return inFlightRequests.get(key) as Promise<{
        success: boolean;
        data?: PaginatedEnquiriesResult;
        message?: string;
      }>;
    }

    set({ isLoadingEnquiries: true, enquiriesError: null });

    return getInFlight(key, async () => {
      try {
        const res = await apiFetchJson<PaginatedEnquiriesResult>(
          `/api/admin/enquiries${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            enquiries: res.data.items,
            enquiriesPagination: res.data.pagination,
            isLoadingEnquiries: false,
          });
          return { success: true, data: res.data };
        }
        const msg = res.message || "Failed to load enquiries.";
        set({ isLoadingEnquiries: false, enquiriesError: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to load enquiries right now.";
        set({ isLoadingEnquiries: false, enquiriesError: msg });
        return { success: false, message: msg };
      }
    });
  },

  getEnquiryById: async (id: string) => {
    try {
      const res = await apiFetchJson<{ enquiry: SafeEnquiry }>(
        `/api/admin/enquiries/${id}`
      );
      if (res.success && res.data?.enquiry) {
        return { success: true, data: res.data.enquiry };
      }
      return { success: false, message: res.message || "Enquiry not found." };
    } catch {
      return { success: false, message: "Unable to load enquiry details." };
    }
  },

  createEnquiry: async (input: CreateEnquiryInput) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ enquiry: SafeEnquiry }>(
        "/api/admin/enquiries",
        {
          method: "POST",
          data: input,
        }
      );
      if (res.success && res.data?.enquiry) {
        const created = res.data.enquiry;
        const currentPagination = get().enquiriesPagination;
        set((state) => ({
          enquiries: [created, ...state.enquiries],
          enquiriesPagination: currentPagination
            ? { ...currentPagination, total: currentPagination.total + 1 }
            : null,
          isMutating: false,
        }));
        return { success: true, data: created };
      }
      const msg = res.message || "Failed to create enquiry.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to create enquiry right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  updateEnquiry: async (id: string, input: UpdateEnquiryInput) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ enquiry: SafeEnquiry }>(
        `/api/admin/enquiries/${id}`,
        {
          method: "PATCH",
          data: input,
        }
      );
      if (res.success && res.data?.enquiry) {
        const updated = res.data.enquiry;
        set((state) => ({
          enquiries: state.enquiries.map((e) => (e.id === id ? updated : e)),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update enquiry.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update enquiry right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteEnquiry: async (id: string) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(
        `/api/admin/enquiries/${id}`,
        { method: "DELETE" }
      );
      if (res.success) {
        const currentPagination = get().enquiriesPagination;
        set((state) => ({
          enquiries: state.enquiries.filter((e) => e.id !== id),
          enquiriesPagination: currentPagination
            ? { ...currentPagination, total: Math.max(0, currentPagination.total - 1) }
            : null,
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete enquiry.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete enquiry right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  // ============================================================================
  // Public Booked Visit & Enquiry Actions
  // ============================================================================

  createPublicBookedVisit: async (input: Omit<CreateBookedVisitInput, "status">) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ bookedVisit: SafeBookedVisit }>(
        "/api/booked-visits",
        {
          method: "POST",
          data: input,
        }
      );
      if (res.success && res.data?.bookedVisit) {
        set({ isMutating: false });
        return { success: true, data: res.data.bookedVisit };
      }
      const msg = res.message || "Failed to book visit.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to book visit right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  createPublicEnquiry: async (input: Omit<CreateEnquiryInput, "status">) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ enquiry: SafeEnquiry }>(
        "/api/enquiries",
        {
          method: "POST",
          data: input,
        }
      );
      if (res.success && res.data?.enquiry) {
        set({ isMutating: false });
        return { success: true, data: res.data.enquiry };
      }
      const msg = res.message || "Failed to submit enquiry.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to submit enquiry right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },
}));
