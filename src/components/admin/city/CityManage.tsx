"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useMasterStore } from "@/store/useMasterStore";
import type { SafeCity } from "@/types/city.types";
import { getMediaUrl } from "@/lib/media";
import { Card, Chip, Btn, TextInput } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";
import CityHeader from "@/components/admin/city/CityHeader";
import CreateCity from "@/components/admin/city/CreateCity";
import EditCity from "@/components/admin/city/EditCity";
import DeleteCity from "@/components/admin/city/DeleteCity";
import LocalityForCity from "@/components/admin/city/LocalityForCity";
import InstituteForCity from "@/components/admin/city/InstituteForCity";

export default function CityManage() {
  const {
    cities,
    citiesPagination,
    isLoadingCities,
    citiesError,
    fetchCities,
    updateCity,
  } = useMasterStore();

  // Filters & Pagination state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"sortOrder" | "city" | "createdAt">("sortOrder");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const limit = 15;

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<SafeCity | null>(null);
  const [deletingCity, setDeletingCity] = useState<SafeCity | null>(null);
  const [localitiesCity, setLocalitiesCity] = useState<SafeCity | null>(null);
  const [institutesCity, setInstitutesCity] = useState<SafeCity | null>(null);

  // Quick toggle status state
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const loadCities = useCallback(async () => {
    await fetchCities({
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
  }, [page, limit, debouncedSearch, statusFilter, sortBy, sortOrder, fetchCities]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadCities();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadCities]);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const handleToggleStatus = async (city: SafeCity) => {
    setTogglingId(city.id);
    const res = await updateCity(city.id, { isActive: !city.isActive });
    setTogglingId(null);

    if (res.success) {
      showToast(
        "success",
        `"${city.city}" is now ${!city.isActive ? "Active" : "Inactive"}.`
      );
    } else {
      showToast("error", res.message || "Failed to update city status.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <CityHeader
        totalCount={citiesPagination?.total ?? cities.length}
        refreshing={isLoadingCities}
        onRefresh={() => loadCities()}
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
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={14} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cities, states, countries, or slugs…"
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

          {/* Right Controls: Status & Sort */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Status Tabs */}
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
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    statusFilter === tab.value
                      ? "bg-white text-slate-900 shadow-2xs font-bold"
                      : "hover:text-slate-900 text-slate-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [by, order] = e.target.value.split("-") as [
                  "sortOrder" | "city" | "createdAt",
                  "asc" | "desc",
                ];
                setSortBy(by);
                setSortOrder(order);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="sortOrder-asc">Sort: Display Order</option>
              <option value="city-asc">Sort: City Name (A–Z)</option>
              <option value="city-desc">Sort: City Name (Z–A)</option>
              <option value="createdAt-desc">Sort: Newest First</option>
              <option value="createdAt-asc">Sort: Oldest First</option>
            </select>

            {/* Reset Filters */}
            {(search.trim().length > 0 ||
              statusFilter !== "all" ||
              sortBy !== "sortOrder" ||
              sortOrder !== "asc") && (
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
        {citiesError && (
          <div className="p-4 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>{citiesError}</span>
            <Btn variant="danger" size="sm" onClick={() => loadCities()}>
              Retry
            </Btn>
          </div>
        )}

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-16">Image</th>
                <th className="py-3.5 px-4">City & Slug</th>
                <th className="py-3.5 px-4">State & Country</th>
                <th className="py-3.5 px-4">Localities</th>
                <th className="py-3.5 px-4">Institutes</th>
                <th className="py-3.5 px-4 text-center">Order</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Created</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoadingCities && cities.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="inline-block animate-spin text-orange-500">
                        <Icon name="refresh" size={20} />
                      </span>
                      <span className="text-xs font-medium">Loading cities…</span>
                    </div>
                  </td>
                </tr>
              ) : cities.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                        <Icon name="map" size={24} />
                      </div>
                      <p className="text-sm font-bold text-slate-700">No cities found</p>
                      <p className="text-xs text-slate-400">
                        {debouncedSearch || statusFilter !== "all"
                          ? "Try adjusting your search or filter criteria."
                          : "Start by adding your first city for student housing."}
                      </p>
                      {!debouncedSearch && statusFilter === "all" && (
                        <Btn
                          variant="brand"
                          size="sm"
                          onClick={() => setIsCreateOpen(true)}
                          className="mt-2"
                        >
                          <Icon name="plus" size={14} />
                          <span>Add First City</span>
                        </Btn>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                cities.map((item) => {
                  const imageUrl = getMediaUrl(item.image?.url);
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
                      {/* Thumbnail */}
                      <td className="py-3 px-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0 flex items-center justify-center">
                          {imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={imageUrl}
                              alt={item.city}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Icon name="map" size={18} className="text-slate-300" />
                          )}
                        </div>
                      </td>

                      {/* City & Slug */}
                      <td className="py-3 px-4 min-w-[160px]">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors">
                          {item.city}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                          /{item.slug}
                        </div>
                      </td>

                      {/* State & Country */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-700">{item.state}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {item.country}
                        </div>
                      </td>

                      {/* Localities Button */}
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => setLocalitiesCity(item)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-orange-50/80 hover:bg-orange-100 text-orange-700 border border-orange-200/60 font-semibold text-xs transition cursor-pointer"
                          title="Manage Localities in this city"
                        >
                          <Icon name="pin" size={12} />
                          <span>Localities</span>
                          {/* <span className="text-[10px] opacity-75">Manage</span> */}
                        </button>
                      </td>

                      {/* Institutes Button */}
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => setInstitutesCity(item)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/80 hover:bg-sky-100 text-sky-700 border border-sky-200/60 font-semibold text-xs transition cursor-pointer"
                          title="Manage Institutes & Universities in this city"
                        >
                          <Icon name="school" size={12} />
                          <span>Institutes</span>
                          {/* <span className="text-[10px] opacity-75">Manage</span> */}
                        </button>
                      </td>

                      {/* Sort Order */}
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px] font-bold">
                          {item.sortOrder}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <Chip tone={item.isActive ? "mint" : "rose"} dot>
                          {item.isActive ? "Active" : "Inactive"}
                        </Chip>
                      </td>

                      {/* Created Date */}
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {createdFormatted}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(item)}
                            disabled={isToggling}
                            title={item.isActive ? "Deactivate City" : "Activate City"}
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
                            onClick={() => setEditingCity(item)}
                            title="Edit City"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="pen" size={13} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingCity(item)}
                            title="Delete City"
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
        {citiesPagination && citiesPagination.total > 0 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/40 text-xs text-slate-500">
            <div>
              Showing{" "}
              <strong className="text-slate-800 font-semibold">
                {(citiesPagination.page - 1) * citiesPagination.limit + 1}
              </strong>{" "}
              to{" "}
              <strong className="text-slate-800 font-semibold">
                {Math.min(
                  citiesPagination.page * citiesPagination.limit,
                  citiesPagination.total
                )}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800 font-semibold">
                {citiesPagination.total}
              </strong>{" "}
              cities
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={citiesPagination.page <= 1 || isLoadingCities}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Previous
              </button>

              <span className="px-3 py-1.5 font-semibold text-slate-700">
                Page {citiesPagination.page} of {citiesPagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  citiesPagination.page >= citiesPagination.totalPages ||
                  isLoadingCities
                }
                onClick={() =>
                  setPage((p) =>
                    Math.min(citiesPagination.totalPages, p + 1)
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
        <CreateCity
          open={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          onSuccess={() => {
            setIsCreateOpen(false);
            showToast("success", "City created successfully.");
            loadCities();
          }}
        />
      )}

      {editingCity && (
        <EditCity
          key={editingCity.id}
          open
          city={editingCity}
          onClose={() => setEditingCity(null)}
          onSuccess={() => {
            setEditingCity(null);
            showToast("success", "City updated successfully.");
            loadCities();
          }}
        />
      )}

      {deletingCity && (
        <DeleteCity
          key={deletingCity.id}
          open
          city={deletingCity}
          onClose={() => setDeletingCity(null)}
          onSuccess={() => {
            const name = deletingCity.city;
            setDeletingCity(null);
            showToast("success", `"${name}" deleted permanently.`);
            loadCities();
          }}
        />
      )}

      {localitiesCity && (
        <LocalityForCity
          city={localitiesCity}
          onClose={() => setLocalitiesCity(null)}
          onChanged={() => loadCities()}
        />
      )}

      {institutesCity && (
        <InstituteForCity
          city={institutesCity}
          onClose={() => setInstitutesCity(null)}
          onChanged={() => loadCities()}
        />
      )}
    </div>
  );
}
