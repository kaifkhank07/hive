"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useCareerStore } from "@/store/useCareerStore";
import { useMasterStore } from "@/store/useMasterStore";
import type { SafeCareerVacancy } from "@/types/career-vacancy.types";
import { Card, Chip, Btn, TextInput } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";
import CareerVacancyHeader from "@/components/admin/career-vacancy/CareerVacancyHeader";
import CreateCareerVacancy from "@/components/admin/career-vacancy/CreateCareerVacancy";
import EditCareerVacancy from "@/components/admin/career-vacancy/EditCareerVacancy";
import CareerVacancyDetails from "@/components/admin/career-vacancy/CareerVacancyDetails";
import DeleteCareerVacancy from "@/components/admin/career-vacancy/DeleteCareerVacancy";

export default function CareerVacancyManage() {
  const {
    vacancies,
    vacanciesPagination,
    isLoadingVacancies,
    vacanciesError,
    fetchVacancies,
    updateVacancy,
  } = useCareerStore();

  const { fetchCities } = useMasterStore();

  // Filters & Pagination state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"sortOrder" | "title" | "createdAt">("sortOrder");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const limit = 15;

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<SafeCareerVacancy | null>(null);
  const [selectedVacancy, setSelectedVacancy] = useState<SafeCareerVacancy | null>(null);
  const [deletingVacancy, setDeletingVacancy] = useState<SafeCareerVacancy | null>(null);

  // Quick toggle & toast state
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    void fetchCities({ page: 1, limit: 100, sortBy: "city", sortOrderDir: "asc" });
  }, [fetchCities]);

  const loadVacancies = useCallback(async () => {
    await fetchVacancies({
      page,
      limit,
      search: debouncedSearch || undefined,
      isActive:
        statusFilter === "all"
          ? undefined
          : statusFilter === "active"
            ? true
            : false,
      sortBy,
      sortOrderDir: sortOrder,
    });
  }, [page, limit, debouncedSearch, statusFilter, sortBy, sortOrder, fetchVacancies]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadVacancies();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadVacancies]);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const handleToggleStatus = async (vacancy: SafeCareerVacancy) => {
    setTogglingId(vacancy.id);
    const res = await updateVacancy(vacancy.id, { isActive: !vacancy.isActive });
    setTogglingId(null);

    if (res.success) {
      showToast(
        "success",
        `"${vacancy.title}" is now ${!vacancy.isActive ? "Active" : "Inactive"}.`
      );
    } else {
      showToast("error", res.message || "Failed to update vacancy status.");
    }
  };

  const hasActiveFilters =
    search.trim().length > 0 ||
    statusFilter !== "all" ||
    sortBy !== "sortOrder" ||
    sortOrder !== "asc";

  return (
    <div className="space-y-6">
      {/* Header */}
      <CareerVacancyHeader
        totalCount={vacanciesPagination?.total ?? vacancies.length}
        refreshing={isLoadingVacancies}
        onRefresh={() => void loadVacancies()}
        onCreateOpen={() => setIsCreateOpen(true)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2 ${toast.type === "success"
            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
            : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${toast.type === "success" ? "bg-emerald-500" : "bg-rose-500"
                }`}
            />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <Icon name="x" size={14} />
          </button>
        </div>
      )}

      {/* Main Content Card */}
      <Card className="overflow-hidden p-0!">
        {/* Filter Toolbar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={14} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search team title, locations, or summary…"
              className="pl-9 pr-9"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Clear search"
              >
                <Icon name="x" size={13} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="inline-flex rounded-xl bg-slate-200/60 p-1 text-xs font-semibold text-slate-600">
              {(
                [
                  { value: "all", label: "All" },
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.value);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${statusFilter === tab.value
                    ? "bg-white text-slate-900 shadow-2xs font-bold"
                    : "hover:text-slate-900 text-slate-600"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [by, order] = e.target.value.split("-") as [
                  "sortOrder" | "title" | "createdAt",
                  "asc" | "desc",
                ];
                setSortBy(by);
                setSortOrder(order);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="sortOrder-asc">Sort: Display Order</option>
              <option value="title-asc">Sort: Title (A–Z)</option>
              <option value="title-desc">Sort: Title (Z–A)</option>
              <option value="createdAt-desc">Sort: Newest First</option>
              <option value="createdAt-asc">Sort: Oldest First</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDebouncedSearch("");
                  setStatusFilter("all");
                  setSortBy("sortOrder");
                  setSortOrder("asc");
                  setPage(1);
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                title="Reset all filters"
              >
                <Icon name="refresh" size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Error Alert */}
        {vacanciesError && (
          <div className="p-4 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>{vacanciesError}</span>
            <Btn variant="danger" size="sm" onClick={() => void loadVacancies()}>
              Retry
            </Btn>
          </div>
        )}

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Team / Vacancy & Slug</th>
                <th className="py-3.5 px-4">Locations</th>
                <th className="py-3.5 px-4">Summary</th>
                <th className="py-3.5 px-4 text-center">Order</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Created</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoadingVacancies && vacancies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="inline-block animate-spin text-orange-500">
                        <Icon name="refresh" size={20} />
                      </span>
                      <span className="text-xs font-medium">Loading career vacancies…</span>
                    </div>
                  </td>
                </tr>
              ) : vacancies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                        <Icon name="star" size={24} />
                      </div>
                      <p className="text-sm font-bold text-slate-700">No vacancies found</p>
                      <p className="text-xs text-slate-400">
                        {debouncedSearch || statusFilter !== "all"
                          ? "Try adjusting your search or filter criteria."
                          : "Start by adding your first open team or vacancy."}
                      </p>
                      {!debouncedSearch && statusFilter === "all" && (
                        <Btn
                          variant="brand"
                          size="sm"
                          onClick={() => setIsCreateOpen(true)}
                          className="mt-2"
                        >
                          <Icon name="plus" size={14} />
                          <span>Add First Vacancy</span>
                        </Btn>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                vacancies.map((item) => {
                  const isToggling = togglingId === item.id;
                  const createdFormatted = item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                    : "—";

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 transition-colors group select-text"
                    >
                      <td className="py-3 px-4 min-w-[200px]">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors">
                          {item.title}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                          /{item.slug}
                        </div>
                      </td>

                      <td className="py-3 px-4 min-w-[160px]">
                        <div className="flex flex-wrap gap-1">
                          {item.locations && item.locations.length > 0 ? (
                            item.locations.map((loc, idx) => {
                              const cityName =
                                typeof loc === "object" && loc !== null
                                  ? loc.city
                                  : String(loc);
                              return (
                                <span
                                  key={idx}
                                  className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]"
                                >
                                  {cityName}
                                </span>
                              );
                            })
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 max-w-xs">
                        <p className="text-slate-600 line-clamp-2 leading-relaxed">
                          {item.summary}
                        </p>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px] font-bold">
                          {item.sortOrder}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <Chip tone={item.isActive ? "mint" : "rose"} dot>
                          {item.isActive ? "Active" : "Inactive"}
                        </Chip>
                      </td>

                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {createdFormatted}
                      </td>

                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleToggleStatus(item)}
                            disabled={isToggling}
                            title={item.isActive ? "Deactivate Vacancy" : "Activate Vacancy"}
                            className={`p-1.5 rounded-lg border transition cursor-pointer disabled:opacity-50 ${item.isActive
                              ? "border-slate-200 text-slate-600 hover:text-amber-700 hover:bg-amber-50"
                              : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                              }`}
                          >
                            {isToggling ? (
                              <span className="inline-block animate-spin">
                                <Icon name="refresh" size={13} />
                              </span>
                            ) : (
                              <Icon name={item.isActive ? "x" : "check"} size={13} />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setSelectedVacancy(item)}
                            title="View Vacancy Details"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="eye" size={13} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingVacancy(item)}
                            title="Edit Vacancy"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="pen" size={13} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingVacancy(item)}
                            title="Delete Vacancy"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          >
                            <Icon name="trash" size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {vacanciesPagination && vacanciesPagination.total > 0 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/40 text-xs text-slate-500">
            <div>
              Showing{" "}
              <strong className="text-slate-800 font-semibold">
                {(vacanciesPagination.page - 1) * vacanciesPagination.limit + 1}
              </strong>{" "}
              to{" "}
              <strong className="text-slate-800 font-semibold">
                {Math.min(
                  vacanciesPagination.page * vacanciesPagination.limit,
                  vacanciesPagination.total
                )}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800 font-semibold">
                {vacanciesPagination.total}
              </strong>{" "}
              vacancies
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={vacanciesPagination.page <= 1 || isLoadingVacancies}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Previous
              </button>

              <span className="px-3 py-1.5 font-semibold text-slate-700">
                Page {vacanciesPagination.page} of {vacanciesPagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  vacanciesPagination.page >= vacanciesPagination.totalPages ||
                  isLoadingVacancies
                }
                onClick={() =>
                  setPage((p) =>
                    Math.min(vacanciesPagination.totalPages, p + 1)
                  )
                }
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Modals */}
      {isCreateOpen && (
        <CreateCareerVacancy
          open={isCreateOpen}
          defaultSortOrder={vacancies.length + 1}
          onClose={() => setIsCreateOpen(false)}
          onSuccess={() => {
            setIsCreateOpen(false);
            showToast("success", "Career vacancy created successfully.");
            void loadVacancies();
          }}
        />
      )}

      {editingVacancy && (
        <EditCareerVacancy
          key={editingVacancy.id}
          open
          vacancy={editingVacancy}
          onClose={() => setEditingVacancy(null)}
          onSuccess={() => {
            setEditingVacancy(null);
            showToast("success", "Career vacancy updated successfully.");
            void loadVacancies();
          }}
        />
      )}

      {selectedVacancy && (
        <CareerVacancyDetails
          key={selectedVacancy.id}
          open
          vacancy={selectedVacancy}
          onClose={() => setSelectedVacancy(null)}
          onEdit={(vacancy) => setEditingVacancy(vacancy)}
        />
      )}

      {deletingVacancy && (
        <DeleteCareerVacancy
          key={deletingVacancy.id}
          open
          vacancy={deletingVacancy}
          onClose={() => setDeletingVacancy(null)}
          onSuccess={() => {
            const title = deletingVacancy.title;
            setDeletingVacancy(null);
            showToast("success", `"${title}" deleted permanently.`);
            void loadVacancies();
          }}
        />
      )}
    </div>
  );
}
