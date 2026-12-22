import axios, { type AxiosRequestConfig } from "axios";
import type { ApiResponse, PaginationMeta } from "@/types/general.types";

// ============================================================================
// Shared Axios Client
// ============================================================================

export const apiClient = axios.create({
  withCredentials: true,
  headers: {
    "Cache-Control": "no-cache",
  },
});

// ============================================================================
// Query String & Request Helpers
// ============================================================================

export function buildQueryString(params: Record<string, unknown> = {}): string {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      qs.set(key, String(value));
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export async function apiFetchJson<T>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<ApiResponse<T>> {
  try {
    const res = await apiClient.request<ApiResponse<T>>({
      url,
      method: "GET",
      ...config,
    });
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverData = error.response?.data as ApiResponse<T> | undefined;
      if (
        serverData &&
        typeof serverData === "object" &&
        "success" in serverData
      ) {
        return serverData;
      }
      return {
        success: false,
        message: error.response?.status
          ? `Request failed with status ${error.response.status}`
          : error.message || "Network request failed.",
      };
    }
    return {
      success: false,
      message: "An unexpected error occurred.",
    };
  }
}

// ============================================================================
// Generic Admin Master CRUD API Factory
// ============================================================================

export function createMasterApi<TSafe, TCreate, TUpdate, TQuery>(
  endpoint: string,
  itemKey: string
) {
  return {
    list: (params: Partial<TQuery> = {}) =>
      apiFetchJson<{ items: TSafe[]; pagination: PaginationMeta }>(
        `/api/admin/${endpoint}${buildQueryString(params as Record<string, unknown>)}`
      ),
    getById: (id: string) =>
      apiFetchJson<Record<string, TSafe>>(`/api/admin/${endpoint}/${id}`).then(
        (res) => ({
          ...res,
          data: res.data ? res.data[itemKey] : undefined,
        })
      ),
    create: (input: TCreate | FormData) =>
      apiFetchJson<Record<string, TSafe>>(`/api/admin/${endpoint}`, {
        method: "POST",
        data: input,
      }).then((res) => ({
        ...res,
        data: res.data ? res.data[itemKey] : undefined,
      })),
    update: (id: string, input: TUpdate | FormData) =>
      apiFetchJson<Record<string, TSafe>>(`/api/admin/${endpoint}/${id}`, {
        method: "PATCH",
        data: input,
      }).then((res) => ({
        ...res,
        data: res.data ? res.data[itemKey] : undefined,
      })),
    remove: (id: string) =>
      apiFetchJson<{ id: string }>(`/api/admin/${endpoint}/${id}`, {
        method: "DELETE",
      }),
  };
}
