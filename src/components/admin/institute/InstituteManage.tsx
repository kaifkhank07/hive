"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useMasterStore } from "@/store/useMasterStore";
import { getMediaUrl } from "@/lib/media";
import type { SafeInstitute } from "@/types/institute.types";
import {
  PageHead,
  Card,
  Chip,
  Btn,
  FormField,
  TextInput,
} from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";

export default function InstituteManage() {
  const {
    institutes,
    institutesPagination,
    isLoadingInstitutes,
    institutesError,
    cities,
    fetchInstitutes,
    fetchCities,
    createInstitute,
    updateInstitute,
    deleteInstitute,
  } = useMasterStore();

  // Filters & Pagination state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"name" | "createdAt">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const limit = 15;

  // Create / Edit Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInstitute, setEditingInstitute] = useState<SafeInstitute | null>(null);
  const [formName, setFormName] = useState("");
  const [formCityId, setFormCityId] = useState("");
  const [formIsActive, setFormIsActive] = useState(true);
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formPreviewUrl, setFormPreviewUrl] = useState<string | null>(null);
  const [formExistingImage, setFormExistingImage] = useState<SafeInstitute["image"] | null>(null);
  const [formRemoveImage, setFormRemoveImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Delete Modal state
  const [deletingInstitute, setDeletingInstitute] = useState<SafeInstitute | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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
    return () => {
      if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
    };
  }, [formPreviewUrl]);

  useEffect(() => {
    void fetchCities({ page: 1, limit: 100, sortBy: "city", sortOrderDir: "asc" });
  }, [fetchCities]);

  const loadInstitutes = useCallback(async () => {
    await fetchInstitutes({
      page,
      limit,
      search: debouncedSearch || undefined,
      city: cityFilter !== "all" ? cityFilter : undefined,
      isActive:
        statusFilter === "all"
          ? undefined
          : statusFilter === "active"
            ? true
            : false,
      sortBy,
      sortOrderDir: sortOrder,
    });
  }, [
    page,
    limit,
    debouncedSearch,
    cityFilter,
    statusFilter,
    sortBy,
    sortOrder,
    fetchInstitutes,
  ]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadInstitutes();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadInstitutes]);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const openCreateModal = () => {
    if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
    setEditingInstitute(null);
    setFormName("");
    setFormCityId(cityFilter !== "all" ? cityFilter : cities[0]?.id || "");
    setFormIsActive(true);
    setFormFile(null);
    setFormPreviewUrl(null);
    setFormExistingImage(null);
    setFormRemoveImage(false);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditModal = (inst: SafeInstitute) => {
    if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
    const cityId = typeof inst.city === "string" ? inst.city : inst.city?.id || "";
    setEditingInstitute(inst);
    setFormName(inst.name);
    setFormCityId(cityId);
    setFormIsActive(inst.isActive);
    setFormFile(null);
    setFormPreviewUrl(null);
    setFormExistingImage(inst.image || null);
    setFormRemoveImage(false);
    setFormError(null);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
    setFormPreviewUrl(null);
    setIsFormOpen(false);
    setEditingInstitute(null);
    setFormError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("Only image files (JPEG, PNG, WebP, SVG) are allowed.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFormError("Image size must be less than 10MB.");
      return;
    }
    setFormError(null);
    if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
    setFormFile(file);
    setFormRemoveImage(false);
    setFormPreviewUrl(URL.createObjectURL(file));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError("Institute name is required.");
      return;
    }
    if (!formCityId) {
      setFormError("Please select a city.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    let res;
    if (editingInstitute) {
      if (formFile) {
        const formData = new FormData();
        formData.append("name", formName.trim());
        formData.append("city", formCityId);
        formData.append("isActive", String(formIsActive));
        formData.append("image", formFile);
        res = await updateInstitute(editingInstitute.id, formData);
      } else {
        res = await updateInstitute(editingInstitute.id, {
          name: formName.trim(),
          city: formCityId,
          isActive: formIsActive,
          ...(formRemoveImage ? { image: null } : {}),
        });
      }
    } else if (formFile) {
      const formData = new FormData();
      formData.append("name", formName.trim());
      formData.append("city", formCityId);
      formData.append("isActive", String(formIsActive));
      formData.append("image", formFile);
      res = await createInstitute(formData);
    } else {
      res = await createInstitute({
        name: formName.trim(),
        city: formCityId,
        isActive: formIsActive,
      });
    }

    setIsSubmitting(false);

    if (res.success) {
      const actionLabel = editingInstitute ? "updated" : "created";
      if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
      setFormPreviewUrl(null);
      setIsFormOpen(false);
      setEditingInstitute(null);
      showToast("success", `Institute ${actionLabel} successfully.`);
      void loadInstitutes();
    } else {
      setFormError(res.message || "Failed to save institute.");
    }
  };

  const handleToggleStatus = async (inst: SafeInstitute) => {
    setTogglingId(inst.id);
    const res = await updateInstitute(inst.id, { isActive: !inst.isActive });
    setTogglingId(null);

    if (res.success) {
      showToast(
        "success",
        `"${inst.name}" is now ${!inst.isActive ? "Active" : "Inactive"}.`
      );
    } else {
      showToast("error", res.message || "Failed to update institute status.");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingInstitute) return;
    setIsDeleting(true);
    setDeleteError(null);

    const res = await deleteInstitute(deletingInstitute.id);
    setIsDeleting(false);

    if (res.success) {
      const deletedName = deletingInstitute.name;
      setDeletingInstitute(null);
      showToast("success", `"${deletedName}" deleted permanently.`);
      void loadInstitutes();
    } else {
      setDeleteError(res.message || "Failed to delete institute.");
    }
  };

  const totalCount = institutesPagination?.total ?? institutes.length;
  const hasActiveFilters =
    search.trim().length > 0 ||
    cityFilter !== "all" ||
    statusFilter !== "all" ||
    sortBy !== "name" ||
    sortOrder !== "asc";

  const activePreviewUrl =
    formPreviewUrl || (!formRemoveImage ? getMediaUrl(formExistingImage?.url) : null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHead
        eyebrow={`Master Data · ${totalCount} ${totalCount === 1 ? "Institute" : "Institutes"}`}
        title="Institute Directory"
        sub="Manage all colleges, universities, and educational institutes across cities."
        actions={
          <div className="flex items-center gap-2.5 flex-wrap">
            <Btn
              variant="ghost"
              size="sm"
              onClick={() => void loadInstitutes()}
              disabled={isLoadingInstitutes}
              title="Refresh institute list"
            >
              <span
                className={`inline-block transition-transform duration-500 ${
                  isLoadingInstitutes ? "rotate-180" : ""
                }`}
              >
                <Icon name="refresh" size={13} />
              </span>
              <span>{isLoadingInstitutes ? "Refreshing…" : "Refresh"}</span>
            </Btn>

            <Btn
              variant="brand"
              size="sm"
              onClick={openCreateModal}
              title="Add a new institute"
            >
              <Icon name="plus" size={13} />
              <span>Add Institute</span>
            </Btn>
          </div>
        }
      />

      {/* Toast Notification */}
      {toast && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2 ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                toast.type === "success" ? "bg-emerald-500" : "bg-rose-500"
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
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5 bg-slate-50/50">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={14} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search institutes or slugs…"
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

          {/* Right Controls: City, Status & Sort */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* City Filter */}
            <select
              value={cityFilter}
              onChange={(e) => {
                setCityFilter(e.target.value);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="all">All Cities</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.city}
                </option>
              ))}
            </select>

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
                  "name" | "createdAt",
                  "asc" | "desc",
                ];
                setSortBy(by);
                setSortOrder(order);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="name-asc">Sort: Name (A–Z)</option>
              <option value="name-desc">Sort: Name (Z–A)</option>
              <option value="createdAt-desc">Sort: Newest First</option>
              <option value="createdAt-asc">Sort: Oldest First</option>
            </select>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDebouncedSearch("");
                  setCityFilter("all");
                  setStatusFilter("all");
                  setSortBy("name");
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
        {institutesError && (
          <div className="p-4 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>{institutesError}</span>
            <Btn variant="danger" size="sm" onClick={() => void loadInstitutes()}>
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
                <th className="py-3.5 px-4">Institute & Slug</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Created</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoadingInstitutes && institutes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="inline-block animate-spin text-orange-500">
                        <Icon name="refresh" size={20} />
                      </span>
                      <span className="text-xs font-medium">Loading institutes…</span>
                    </div>
                  </td>
                </tr>
              ) : institutes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                        <Icon name="school" size={24} />
                      </div>
                      <p className="text-sm font-bold text-slate-700">No institutes found</p>
                      <p className="text-xs text-slate-400">
                        {debouncedSearch || cityFilter !== "all" || statusFilter !== "all"
                          ? "Try adjusting your search or filter criteria."
                          : "Start by adding your first institute."}
                      </p>
                      {!debouncedSearch && cityFilter === "all" && statusFilter === "all" && (
                        <Btn
                          variant="brand"
                          size="sm"
                          onClick={openCreateModal}
                          className="mt-2"
                        >
                          <Icon name="plus" size={14} />
                          <span>Add First Institute</span>
                        </Btn>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                institutes.map((item) => {
                  const imageUrl = getMediaUrl(item.image?.url);
                  const isToggling = togglingId === item.id;
                  const cityName =
                    typeof item.city === "object" && item.city
                      ? item.city.city
                      : "—";
                  const cityState =
                    typeof item.city === "object" && item.city
                      ? item.city.state
                      : "";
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
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Icon name="school" size={18} className="text-slate-300" />
                          )}
                        </div>
                      </td>

                      {/* Institute & Slug */}
                      <td className="py-3 px-4 min-w-[200px]">
                        <div className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                          /{item.slug}
                        </div>
                      </td>

                      {/* City */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-700">{cityName}</div>
                        {cityState && (
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {cityState}
                          </div>
                        )}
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
                            onClick={() => void handleToggleStatus(item)}
                            disabled={isToggling}
                            title={item.isActive ? "Deactivate Institute" : "Activate Institute"}
                            className={`p-1.5 rounded-lg border transition cursor-pointer disabled:opacity-50 ${
                              item.isActive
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
                            onClick={() => openEditModal(item)}
                            title="Edit Institute"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="pen" size={13} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setDeleteError(null);
                              setDeletingInstitute(item);
                            }}
                            title="Delete Institute"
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
        {institutesPagination && institutesPagination.total > 0 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/40 text-xs text-slate-500">
            <div>
              Showing{" "}
              <strong className="text-slate-800 font-semibold">
                {(institutesPagination.page - 1) * institutesPagination.limit + 1}
              </strong>{" "}
              to{" "}
              <strong className="text-slate-800 font-semibold">
                {Math.min(
                  institutesPagination.page * institutesPagination.limit,
                  institutesPagination.total
                )}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800 font-semibold">
                {institutesPagination.total}
              </strong>{" "}
              institutes
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={institutesPagination.page <= 1 || isLoadingInstitutes}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Previous
              </button>

              <span className="px-3 py-1.5 font-semibold text-slate-700">
                Page {institutesPagination.page} of {institutesPagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  institutesPagination.page >= institutesPagination.totalPages ||
                  isLoadingInstitutes
                }
                onClick={() =>
                  setPage((p) =>
                    Math.min(institutesPagination.totalPages, p + 1)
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

      {/* Create / Edit Institute Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isSubmitting) closeFormModal();
          }}
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Icon name="school" size={17} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    {editingInstitute ? "Edit Institute" : "Add Institute"}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {editingInstitute
                      ? "Update institute details, city, or image"
                      : "Create a new institute under a city"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeFormModal}
                disabled={isSubmitting}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Close"
              >
                <Icon name="x" size={15} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {formError}
                </div>
              )}

              <FormField label="City *">
                <select
                  value={formCityId}
                  onChange={(e) => setFormCityId(e.target.value)}
                  disabled={isSubmitting}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition"
                >
                  <option value="">Select a city</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.city}, {c.state}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Institute Name *">
                <TextInput
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., NMIMS Mumbai"
                  disabled={isSubmitting}
                  required
                />
              </FormField>

              <FormField label="Institute Image">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                    {activePreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={activePreviewUrl}
                        alt="Institute preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Icon name="school" size={22} className="text-slate-300" />
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer transition w-fit">
                      <Icon name="upload" size={13} />
                      <span>{activePreviewUrl ? "Change Image" : "Upload Image"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={isSubmitting}
                        className="sr-only"
                      />
                    </label>
                    {activePreviewUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          if (formPreviewUrl) URL.revokeObjectURL(formPreviewUrl);
                          setFormPreviewUrl(null);
                          setFormFile(null);
                          setFormRemoveImage(true);
                        }}
                        disabled={isSubmitting}
                        className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 text-left cursor-pointer"
                      >
                        Remove image
                      </button>
                    )}
                  </div>
                </div>
              </FormField>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formIsActive}
                  onChange={(e) => setFormIsActive(e.target.checked)}
                  disabled={isSubmitting}
                  className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                <span>Active (visible on public website)</span>
              </label>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <Btn
                  variant="ghost"
                  size="md"
                  onClick={closeFormModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </Btn>
                <Btn type="submit" variant="brand" size="md" disabled={isSubmitting}>
                  {isSubmitting
                    ? "Saving…"
                    : editingInstitute
                      ? "Save Changes"
                      : "Create Institute"}
                </Btn>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingInstitute && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) setDeletingInstitute(null);
          }}
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-rose-50/40">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <Icon name="trash" size={17} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Delete Institute
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Permanent deletion confirmation
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeletingInstitute(null)}
                disabled={isDeleting}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Close"
              >
                <Icon name="x" size={15} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {deleteError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {deleteError}
                </div>
              )}

              <p className="text-sm text-slate-600 leading-relaxed">
                Are you sure you want to permanently delete{" "}
                <strong className="text-slate-900 font-bold">
                  &ldquo;{deletingInstitute.name}&rdquo;
                </strong>
                ? This action cannot be undone.
              </p>

              <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-800 text-xs">
                <strong>Integrity Guard:</strong> If any Hostels reference this institute, deletion will be blocked until they are unlinked.
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <Btn
                variant="ghost"
                size="md"
                onClick={() => setDeletingInstitute(null)}
                disabled={isDeleting}
              >
                Cancel
              </Btn>
              <Btn
                variant="danger"
                size="md"
                onClick={() => void handleDeleteConfirm()}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting…" : "Delete Institute"}
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
