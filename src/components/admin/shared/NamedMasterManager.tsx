"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Btn, Card, Chip, FormField, PageHead, TextInput } from "../ui/AdminUI";
import Icon from "../ui/AdminIcons";
import { getMediaUrl } from "@/lib/media";
import type { IFileOption, PaginationMeta } from "@/types/general.types";

export interface NamedMasterItem {
  id: string;
  name: string;
  image?: IFileOption;
  isActive: boolean;
  createdAt: string;
}

export interface NamedMasterManagerProps {
  title: string;
  subtitle: string;
  entityLabel: string;
  icon: string;
  withImage?: boolean;
  items: NamedMasterItem[];
  pagination: PaginationMeta | null;
  isLoading: boolean;
  error: string | null;
  onFetch: (params: {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    sortBy?: "name" | "createdAt";
    sortOrderDir?: "asc" | "desc";
  }) => Promise<{ success: boolean; message?: string }>;
  onCreate: (
    input: FormData | { name: string; isActive?: boolean }
  ) => Promise<{ success: boolean; message?: string }>;
  onUpdate: (
    id: string,
    input: FormData | { name?: string; isActive?: boolean }
  ) => Promise<{ success: boolean; message?: string }>;
  onDelete: (id: string) => Promise<{ success: boolean; message?: string }>;
}

const PAGE_LIMIT = 10;

export default function NamedMasterManager({
  title,
  subtitle,
  entityLabel,
  icon,
  withImage = true,
  items,
  pagination,
  isLoading,
  error,
  onFetch,
  onCreate,
  onUpdate,
  onDelete,
}: NamedMasterManagerProps) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"name" | "createdAt">("name");
  const [sortOrderDir, setSortOrderDir] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NamedMasterItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<NamedMasterItem | null>(null);

  const [name, setName] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const loadData = useCallback(async () => {
    await onFetch({
      page: currentPage,
      limit: PAGE_LIMIT,
      sortBy,
      sortOrderDir,
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(statusFilter === "active"
        ? { isActive: true }
        : statusFilter === "inactive"
          ? { isActive: false }
          : {}),
    });
  }, [currentPage, debouncedSearch, statusFilter, sortBy, sortOrderDir, onFetch]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadData();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadData]);

  const openCreate = () => {
    setEditingItem(null);
    setName("");
    setIsActive(true);
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setFormError(null);
    setFormOpen(true);
  };

  const openEdit = (item: NamedMasterItem) => {
    setEditingItem(item);
    setName(item.name);
    setIsActive(item.isActive);
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setFormError(null);
    setFormOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("Only image files are allowed.");
      return;
    }
    setFormError(null);
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError(`${entityLabel} name is required.`);
      return;
    }

    setSubmitting(true);
    let res: { success: boolean; message?: string };

    if (withImage && selectedFile) {
      const fd = new FormData();
      fd.append("name", name.trim());
      fd.append("isActive", String(isActive));
      fd.append("image", selectedFile);
      res = editingItem
        ? await onUpdate(editingItem.id, fd)
        : await onCreate(fd);
    } else {
      const payload = { name: name.trim(), isActive };
      res = editingItem
        ? await onUpdate(editingItem.id, payload)
        : await onCreate(payload);
    }

    setSubmitting(false);

    if (res.success) {
      setFormOpen(false);
      setFeedback({
        type: "success",
        message: `${entityLabel} ${editingItem ? "updated" : "created"} successfully.`,
      });
      void loadData();
    } else {
      setFormError(res.message || `Failed to save ${entityLabel.toLowerCase()}.`);
    }
  };

  const handleToggleStatus = async (item: NamedMasterItem) => {
    setTogglingId(item.id);
    const res = await onUpdate(item.id, { isActive: !item.isActive });
    setTogglingId(null);

    if (res.success) {
      setFeedback({
        type: "success",
        message: `${entityLabel} marked as ${!item.isActive ? "Active" : "Inactive"}.`,
      });
    } else {
      setFeedback({
        type: "error",
        message: res.message || "Failed to update status.",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    setDeleteError(null);
    setDeleting(true);
    const res = await onDelete(deletingItem.id);
    setDeleting(false);

    if (res.success) {
      setDeletingItem(null);
      setFeedback({
        type: "success",
        message: `${entityLabel} deleted successfully.`,
      });
      void loadData();
    } else {
      setDeleteError(res.message || `Failed to delete ${entityLabel.toLowerCase()}.`);
    }
  };

  const totalCount = pagination?.total ?? items.length;
  const totalPages =
    pagination?.totalPages ?? Math.max(1, Math.ceil(totalCount / PAGE_LIMIT));

  const hasFilters = useMemo(
    () =>
      search.trim().length > 0 ||
      statusFilter !== "all" ||
      sortBy !== "name" ||
      sortOrderDir !== "asc",
    [search, statusFilter, sortBy, sortOrderDir]
  );

  const existingEditImage = editingItem?.image
    ? getMediaUrl(editingItem.image.url || editingItem.image.publickey)
    : null;

  return (
    <div className="space-y-6">
      <PageHead
        eyebrow={`Master Management · ${totalCount} ${entityLabel}${totalCount === 1 ? "" : "s"}`}
        title={title}
        sub={subtitle}
        actions={
          <>
            <Btn variant="ghost" size="sm" onClick={loadData} disabled={isLoading}>
              <Icon name="refresh" size={13} />
              <span>{isLoading ? "Refreshing…" : "Refresh"}</span>
            </Btn>
            <Btn variant="brand" size="sm" onClick={openCreate}>
              <Icon name="plus" size={13} />
              <span>Add {entityLabel}</span>
            </Btn>
          </>
        }
      />

      {feedback && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between text-xs font-semibold ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <Icon name="x" size={13} />
          </button>
        </div>
      )}

      <Card className="p-0 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={14} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${entityLabel.toLowerCase()}…`}
              className="pl-9"
            />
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
                    setCurrentPage(1);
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

            <select
              value={`${sortBy}-${sortOrderDir}`}
              onChange={(e) => {
                const [sb, sod] = e.target.value.split("-") as [
                  "name" | "createdAt",
                  "asc" | "desc"
                ];
                setSortBy(sb);
                setSortOrderDir(sod);
                setCurrentPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 cursor-pointer"
            >
              <option value="name-asc">Name (A → Z)</option>
              <option value="name-desc">Name (Z → A)</option>
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
            </select>

            {hasFilters && (
              <Btn
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setDebouncedSearch("");
                  setStatusFilter("all");
                  setSortBy("name");
                  setSortOrderDir("asc");
                  setCurrentPage(1);
                }}
              >
                Reset
              </Btn>
            )}
          </div>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>Error: {error}</span>
            <Btn variant="danger" size="sm" onClick={loadData}>
              Retry
            </Btn>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {withImage && <th className="py-3 px-4 w-20">Icon</th>}
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4 w-28">Status</th>
                <th className="py-3 px-4 w-32">Created</th>
                <th className="py-3 px-4 text-right w-32">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading && items.length === 0 ? (
                <tr>
                  <td
                    colSpan={withImage ? 5 : 4}
                    className="py-12 text-center text-slate-400"
                  >
                    Loading {entityLabel.toLowerCase()}s…
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td
                    colSpan={withImage ? 5 : 4}
                    className="py-12 text-center text-slate-400"
                  >
                    No {entityLabel.toLowerCase()}s found.
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const imgUrl = item.image
                    ? getMediaUrl(item.image.url || item.image.publickey)
                    : null;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      {withImage && (
                        <td className="py-3 px-4">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                            {imgUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={imgUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Icon
                                name={icon}
                                size={15}
                                className="text-slate-400"
                              />
                            )}
                          </div>
                        </td>
                      )}
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {item.name}
                      </td>
                      <td className="py-3 px-4">
                        <Chip tone={item.isActive ? "mint" : "rose"} dot>
                          {item.isActive ? "Active" : "Inactive"}
                        </Chip>
                      </td>
                      <td className="py-3 px-4 text-slate-500 text-[11px]">
                        {new Date(item.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(item)}
                            disabled={togglingId === item.id}
                            title={item.isActive ? "Deactivate" : "Activate"}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                          >
                            <Icon name={item.isActive ? "x" : "check"} size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            title={`Edit ${entityLabel}`}
                            className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg cursor-pointer"
                          >
                            <Icon name="pen" size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteError(null);
                              setDeletingItem(item);
                            }}
                            title={`Delete ${entityLabel}`}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                          >
                            <Icon name="trash" size={14} />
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

        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50/50">
            <span className="text-slate-500 font-medium">
              Page <span className="font-bold text-slate-800">{currentPage}</span> of{" "}
              <span className="font-bold text-slate-800">{totalPages}</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1 || isLoading}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages || isLoading}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Create / Edit Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !submitting) setFormOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-base font-bold text-slate-900">
                {editingItem ? `Edit ${entityLabel}` : `Add ${entityLabel}`}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                disabled={submitting}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <Icon name="x" size={15} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {formError}
                </div>
              )}

              <FormField label={`${entityLabel} Name *`}>
                <TextInput
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={`Enter ${entityLabel.toLowerCase()} name…`}
                  disabled={submitting}
                />
              </FormField>

              {withImage && (
                <FormField label="Icon / Image (Optional)">
                  {previewUrl || existingEditImage ? (
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 mb-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl || existingEditImage || ""}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <label className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold cursor-pointer">
                        Change
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          disabled={submitting}
                          className="hidden"
                        />
                      </label>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-slate-200 hover:border-amber-400 hover:bg-amber-50/20 rounded-xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors">
                      <Icon name="card" size={18} className="text-slate-400" />
                      <span className="text-xs font-semibold text-amber-600">
                        Click to upload image
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={submitting}
                        className="hidden"
                      />
                    </label>
                  )}
                </FormField>
              )}

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  disabled={submitting}
                />
                <span>Active</span>
              </label>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <Btn
                  variant="ghost"
                  size="md"
                  onClick={() => setFormOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </Btn>
                <Btn type="submit" variant="brand" size="md" disabled={submitting}>
                  {submitting
                    ? "Saving…"
                    : editingItem
                      ? "Save Changes"
                      : `Create ${entityLabel}`}
                </Btn>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeletingItem(null);
          }}
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-rose-50/40 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Delete {entityLabel}
              </h3>
              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                disabled={deleting}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <Icon name="x" size={15} />
              </button>
            </div>

            <div className="p-6 space-y-3">
              {deleteError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {deleteError}
                </div>
              )}
              <p className="text-xs text-slate-600">
                Are you sure you want to delete{" "}
                <span className="font-bold text-slate-900">
                  {deletingItem.name}
                </span>
                ? This cannot be undone.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
              <Btn
                variant="ghost"
                size="md"
                onClick={() => setDeletingItem(null)}
                disabled={deleting}
              >
                Cancel
              </Btn>
              <Btn
                variant="danger"
                size="md"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting…" : "Delete"}
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
