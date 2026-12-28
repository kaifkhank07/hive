import { create } from "zustand";
import {
  apiFetchJson,
  buildQueryString,
  createMasterApi,
} from "@/lib/admin-api-helpers";
import type { PaginationMeta } from "@/types/general.types";
import type {
  SafeCareerVacancy,
  PublicCareerVacancy,
  CreateCareerVacancyInput,
  UpdateCareerVacancyInput,
  CareerVacancyQueryParams,
} from "@/types/career-vacancy.types";
import type {
  SafeCareerLead,
  UpdateCareerLeadInput,
  CareerLeadQueryParams,
  PaginatedCareerLeadsResult,
} from "@/types/career-lead.types";

const vacancyApi = createMasterApi<
  SafeCareerVacancy,
  CreateCareerVacancyInput,
  UpdateCareerVacancyInput,
  CareerVacancyQueryParams
>("career-vacancies", "vacancy");

export interface CareerState {
  // Admin Career Vacancies State
  vacancies: SafeCareerVacancy[];
  vacanciesPagination: PaginationMeta | null;
  isLoadingVacancies: boolean;
  vacanciesError: string | null;

  // Public Career Vacancies State
  publicVacancies: PublicCareerVacancy[];
  isLoadingPublicVacancies: boolean;
  publicVacanciesError: string | null;

  // Admin Career Leads State
  careerLeads: SafeCareerLead[];
  careerLeadsPagination: PaginationMeta | null;
  isLoadingCareerLeads: boolean;
  careerLeadsError: string | null;

  // Public Application Submission State
  isSubmitting: boolean;
  submitError: string | null;

  // Global Mutation State
  isMutating: boolean;
  error: string | null;

  // Admin Career Vacancy Actions
  fetchVacancies: (
    params?: Partial<CareerVacancyQueryParams>
  ) => Promise<{ success: boolean; message?: string }>;
  getVacancyById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeCareerVacancy; message?: string }>;
  createVacancy: (
    input: CreateCareerVacancyInput
  ) => Promise<{ success: boolean; data?: SafeCareerVacancy; message?: string }>;
  updateVacancy: (
    id: string,
    input: UpdateCareerVacancyInput
  ) => Promise<{ success: boolean; data?: SafeCareerVacancy; message?: string }>;
  deleteVacancy: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;

  // Public Career Vacancy Actions
  fetchPublicVacancies: () => Promise<{
    success: boolean;
    data?: PublicCareerVacancy[];
    message?: string;
  }>;

  // Public Career Lead Actions
  submitCareerApplication: (
    formData: FormData
  ) => Promise<{ success: boolean; data?: SafeCareerLead; message?: string }>;

  // Admin Career Lead Actions
  fetchCareerLeads: (
    params?: Partial<CareerLeadQueryParams>
  ) => Promise<{
    success: boolean;
    data?: PaginatedCareerLeadsResult;
    message?: string;
  }>;
  getCareerLeadById: (
    id: string
  ) => Promise<{ success: boolean; data?: SafeCareerLead; message?: string }>;
  updateCareerLead: (
    id: string,
    input: UpdateCareerLeadInput
  ) => Promise<{ success: boolean; data?: SafeCareerLead; message?: string }>;
  deleteCareerLead: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>;
}

export const useCareerStore = create<CareerState>((set) => ({
  // Admin Career Vacancies State
  vacancies: [],
  vacanciesPagination: null,
  isLoadingVacancies: false,
  vacanciesError: null,

  // Public Career Vacancies State
  publicVacancies: [],
  isLoadingPublicVacancies: false,
  publicVacanciesError: null,

  // Admin Career Leads State
  careerLeads: [],
  careerLeadsPagination: null,
  isLoadingCareerLeads: false,
  careerLeadsError: null,

  // Public Application Submission State
  isSubmitting: false,
  submitError: null,

  // Global Mutation State
  isMutating: false,
  error: null,

  // ============================================================================
  // Admin Career Vacancy Actions
  // ============================================================================

  fetchVacancies: async (params = {}) => {
    set({ isLoadingVacancies: true, vacanciesError: null });
    try {
      const res = await vacancyApi.list(params);
      if (res.success && res.data) {
        set({
          vacancies: res.data.items,
          vacanciesPagination: res.data.pagination,
          isLoadingVacancies: false,
        });
        return { success: true };
      }
      const msg = res.message || "Failed to load career vacancies.";
      set({ isLoadingVacancies: false, vacanciesError: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to connect to server.";
      set({ isLoadingVacancies: false, vacanciesError: msg });
      return { success: false, message: msg };
    }
  },

  getVacancyById: async (id) => {
    try {
      const res = await vacancyApi.getById(id);
      if (res.success && res.data) {
        return { success: true, data: res.data };
      }
      return {
        success: false,
        message: res.message || "Failed to load career vacancy.",
      };
    } catch {
      return { success: false, message: "Unable to load career vacancy." };
    }
  },

  createVacancy: async (input) => {
    set({ isMutating: true, error: null });
    try {
      const res = await vacancyApi.create(input);
      if (res.success && res.data) {
        const created = res.data;
        set((state) => ({
          vacancies: [created, ...state.vacancies],
          isMutating: false,
        }));
        return { success: true, data: created };
      }
      const msg = res.message || "Failed to create career vacancy.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to create career vacancy right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  updateVacancy: async (id, input) => {
    set({ isMutating: true, error: null });
    try {
      const res = await vacancyApi.update(id, input);
      if (res.success && res.data) {
        const updated = res.data;
        set((state) => ({
          vacancies: state.vacancies.map((item) =>
            item.id === id ? updated : item
          ),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update career vacancy.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update career vacancy right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteVacancy: async (id) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(
        `/api/admin/career-vacancies/${id}`,
        { method: "DELETE" }
      );
      if (res.success) {
        set((state) => ({
          vacancies: state.vacancies.filter((item) => item.id !== id),
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete career vacancy.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete career vacancy right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  // ============================================================================
  // Public Career Vacancy Actions
  // ============================================================================

  fetchPublicVacancies: async () => {
    set({ isLoadingPublicVacancies: true, publicVacanciesError: null });
    try {
      const res = await apiFetchJson<{ items: PublicCareerVacancy[] }>(
        `/api/career-vacancies${buildQueryString()}`
      );
      if (res.success && res.data) {
        set({
          publicVacancies: res.data.items,
          isLoadingPublicVacancies: false,
          publicVacanciesError: null,
        });
        return { success: true, data: res.data.items };
      }
      const msg = res.message || "Failed to load open teams.";
      set({ isLoadingPublicVacancies: false, publicVacanciesError: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to load open teams right now.";
      set({ isLoadingPublicVacancies: false, publicVacanciesError: msg });
      return { success: false, message: msg };
    }
  },

  // ============================================================================
  // Public Career Lead Actions
  // ============================================================================

  submitCareerApplication: async (formData) => {
    set({ isSubmitting: true, submitError: null });
    try {
      const res = await apiFetchJson<{ careerLead: SafeCareerLead }>(
        "/api/career-leads",
        {
          method: "POST",
          data: formData,
        }
      );
      if (res.success && res.data?.careerLead) {
        set({ isSubmitting: false, submitError: null });
        return { success: true, data: res.data.careerLead };
      }
      const msg = res.message || "Failed to submit application.";
      set({ isSubmitting: false, submitError: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to submit application right now.";
      set({ isSubmitting: false, submitError: msg });
      return { success: false, message: msg };
    }
  },

  // ============================================================================
  // Admin Career Lead Actions
  // ============================================================================

  fetchCareerLeads: async (params = {}) => {
    set({ isLoadingCareerLeads: true, careerLeadsError: null });
    try {
      const res = await apiFetchJson<PaginatedCareerLeadsResult>(
        `/api/admin/career-leads${buildQueryString(params as Record<string, unknown>)}`
      );
      if (res.success && res.data) {
        set({
          careerLeads: res.data.items,
          careerLeadsPagination: res.data.pagination,
          isLoadingCareerLeads: false,
        });
        return { success: true, data: res.data };
      }
      const msg = res.message || "Failed to load career applications.";
      set({ isLoadingCareerLeads: false, careerLeadsError: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to load career applications right now.";
      set({ isLoadingCareerLeads: false, careerLeadsError: msg });
      return { success: false, message: msg };
    }
  },

  getCareerLeadById: async (id) => {
    try {
      const res = await apiFetchJson<{ careerLead: SafeCareerLead }>(
        `/api/admin/career-leads/${id}`
      );
      if (res.success && res.data?.careerLead) {
        return { success: true, data: res.data.careerLead };
      }
      return {
        success: false,
        message: res.message || "Failed to load career application.",
      };
    } catch {
      return {
        success: false,
        message: "Unable to load career application right now.",
      };
    }
  },

  updateCareerLead: async (id, input) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ careerLead: SafeCareerLead }>(
        `/api/admin/career-leads/${id}`,
        {
          method: "PATCH",
          data: input,
        }
      );
      if (res.success && res.data?.careerLead) {
        const updated = res.data.careerLead;
        set((state) => ({
          careerLeads: state.careerLeads.map((item) =>
            item.id === id ? updated : item
          ),
          isMutating: false,
        }));
        return { success: true, data: updated };
      }
      const msg = res.message || "Failed to update career application.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to update career application right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },

  deleteCareerLead: async (id) => {
    set({ isMutating: true, error: null });
    try {
      const res = await apiFetchJson<{ id: string }>(
        `/api/admin/career-leads/${id}`,
        { method: "DELETE" }
      );
      if (res.success) {
        set((state) => ({
          careerLeads: state.careerLeads.filter((item) => item.id !== id),
          isMutating: false,
        }));
        return { success: true };
      }
      const msg = res.message || "Failed to delete career application.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    } catch {
      const msg = "Unable to delete career application right now.";
      set({ isMutating: false, error: msg });
      return { success: false, message: msg };
    }
  },
}));
