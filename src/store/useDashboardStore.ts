import { create } from "zustand";
import { apiFetchJson } from "@/lib/admin-api-helpers";
import type { DashboardData } from "@/types/dashboard.types";

interface DashboardState {
  // Dashboard Module State
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: number | null;

  // Dashboard Actions
  fetchDashboardData: (force?: boolean) => Promise<void>;
  reset: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  // Dashboard Module State
  data: null,
  isLoading: false,
  error: null,
  lastFetchedAt: null,

  // Dashboard Actions
  fetchDashboardData: async (force = false) => {
    const { data, isLoading } = get();
    if (isLoading) return;
    if (data && !force) return;

    set({ isLoading: true, error: null });
    try {
      const response = await apiFetchJson<DashboardData>("/api/admin/dashboard");
      if (response.success && response.data) {
        set({
          data: response.data,
          isLoading: false,
          error: null,
          lastFetchedAt: Date.now(),
        });
      } else {
        set({
          isLoading: false,
          error: response.message || "Failed to load dashboard statistics.",
        });
      }
    } catch (err) {
      set({
        isLoading: false,
        error:
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while fetching dashboard statistics.",
      });
    }
  },

  reset: () =>
    set({ data: null, isLoading: false, error: null, lastFetchedAt: null }),
}));
