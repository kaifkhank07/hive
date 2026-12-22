"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useMasterStore } from "@/store/useMasterStore";
import { getMediaUrl } from "@/lib/media";
import type { SafeCity } from "@/types/city.types";
import type { SafeInstitute } from "@/types/institute.types";
import { Btn, FormField, TextInput, Chip } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";

interface InstituteForCityProps {
  city: SafeCity;
  onClose: () => void;
  onChanged?: () => void;
}

export default function InstituteForCity({
  city,
  onClose,
  onChanged,
}: InstituteForCityProps) {
  const {
    institutes,
    isLoadingInstitutes,
    institutesError,
    fetchInstitutes,
    createInstitute,
    updateInstitute,
    deleteInstitute,
  } = useMasterStore();

  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Add Form State
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newIsActive, setNewIsActive] = useState(true);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newPreviewUrl, setNewPreviewUrl] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Edit Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editIsActive, setEditIsActive] = useState(true);
  const [editExistingImage, setEditExistingImage] = useState<SafeInstitute["image"] | null>(null);
  const [editRemoveImage, setEditRemoveImage] = useState(false);
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Toggle State
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Delete State
  const [deletingInstitute, setDeletingInstitute] = useState<SafeInstitute | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadInstitutes = useCallback(async () => {
    await fetchInstitutes({
      city: city.id,
      limit: 100,
    });
  }, [city.id, fetchInstitutes]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadInstitutes();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadInstitutes]);

  useEffect(() => {
    return () => {
      if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl);
    };
  }, [newPreviewUrl]);

  useEffect(() => {
    return () => {
      if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
    };
  }, [editPreviewUrl]);

  const showFeedback = (type: "success" | "error", message: string) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const cityInstitutes = useMemo(() => {
    const filtered = institutes.filter((inst) =>
      typeof inst.city === "string" ? inst.city === city.id : inst.city?.id === city.id
    );
    if (!search.trim()) return filtered;
    const q = search.toLowerCase();
    return filtered.filter(
      (inst) =>
        inst.name.toLowerCase().includes(q) || inst.slug.toLowerCase().includes(q)
    );
  }, [institutes, city.id, search]);

  const handleNewFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setCreateError("Only image files (JPEG, PNG, WebP, SVG) are allowed.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setCreateError("Image size must be less than 10MB.");
      return;
    }
    setCreateError(null);
    if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl);
    setNewFile(file);
    setNewPreviewUrl(URL.createObjectURL(file));
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showFeedback("error", "Only image files (JPEG, PNG, WebP, SVG) are allowed.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showFeedback("error", "Image size must be less than 10MB.");
      return;
    }
    if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
    setEditFile(file);
    setEditRemoveImage(false);
    setEditPreviewUrl(URL.createObjectURL(file));
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setCreateError("Institute name is required.");
      return;
    }

    setIsCreating(true);
    setCreateError(null);

    let res;
    if (newFile) {
      const formData = new FormData();
      formData.append("name", newName.trim());
      formData.append("city", city.id);
      formData.append("isActive", String(newIsActive));
      formData.append("image", newFile);
      res = await createInstitute(formData);
    } else {
      res = await createInstitute({
        name: newName.trim(),
        city: city.id,
        isActive: newIsActive,
      });
    }

    setIsCreating(false);

    if (res.success) {
      setNewName("");
      setNewIsActive(true);
      setNewFile(null);
      if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl);
      setNewPreviewUrl(null);
      setIsAdding(false);
      showFeedback("success", "Institute added successfully.");
      onChanged?.();
    } else {
      setCreateError(res.message || "Failed to add institute.");
    }
  };

  const handleStartEdit = (inst: SafeInstitute) => {
    setEditingId(inst.id);
    setEditName(inst.name);
    setEditIsActive(inst.isActive);
    setEditExistingImage(inst.image || null);
    setEditRemoveImage(false);
    setEditFile(null);
    if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
    setEditPreviewUrl(null);
  };

  const handleEditSubmit = async (id: string) => {
    if (!editName.trim()) return;
    setIsUpdating(true);

    let res;
    if (editFile) {
      const formData = new FormData();
      formData.append("name", editName.trim());
      formData.append("isActive", String(editIsActive));
      formData.append("image", editFile);
      res = await updateInstitute(id, formData);
    } else {
      res = await updateInstitute(id, {
        name: editName.trim(),
        isActive: editIsActive,
        ...(editRemoveImage ? { image: null } : {}),
      });
    }

    setIsUpdating(false);

    if (res.success) {
      setEditingId(null);
      setEditFile(null);
      if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
      setEditPreviewUrl(null);
      showFeedback("success", "Institute updated.");
      onChanged?.();
    } else {
      showFeedback("error", res.message || "Failed to update institute.");
    }
  };

  const handleToggleStatus = async (inst: SafeInstitute) => {
    setTogglingId(inst.id);
    const res = await updateInstitute(inst.id, { isActive: !inst.isActive });
    setTogglingId(null);

    if (res.success) {
      showFeedback(
        "success",
        `"${inst.name}" is now ${!inst.isActive ? "Active" : "Inactive"}.`
      );
      onChanged?.();
    } else {
      showFeedback("error", res.message || "Failed to update status.");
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
      showFeedback("success", `"${deletedName}" deleted permanently.`);
      onChanged?.();
    } else {
      setDeleteError(res.message || "Failed to delete institute.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isCreating && !isUpdating && !isDeleting) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">
                <Icon name="school" size={12} />
                <span>
                  {city.city}, {city.state}
                </span>
              </span>
              <span className="text-xs text-slate-400 font-medium">
                ({cityInstitutes.length} {cityInstitutes.length === 1 ? "institute" : "institutes"})
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Colleges & Universities
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Manage educational institutions and campuses in {city.city}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isAdding && (
              <Btn
                variant="brand"
                size="sm"
                onClick={() => {
                  setIsAdding(true);
                  setNewName("");
                  setNewFile(null);
                  if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl);
                  setNewPreviewUrl(null);
                  setCreateError(null);
                }}
              >
                <Icon name="plus" size={13} />
                <span>Add Institute</span>
              </Btn>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <Icon name="x" size={15} />
            </button>
          </div>
        </div>

        {/* Modal Feedback Toast */}
        {feedback && (
          <div
            className={`p-3 text-xs font-semibold flex items-center justify-between border-b ${
              feedback.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            <span>{feedback.message}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              <Icon name="x" size={12} />
            </button>
          </div>
        )}

        {/* Expandable Add Institute Box */}
        {isAdding && (
          <form
            onSubmit={handleCreateSubmit}
            className="p-4 bg-sky-50/50 border-b border-sky-200/70 space-y-3 animate-in slide-in-from-top-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-950 uppercase tracking-wider flex items-center gap-1.5">
                <Icon name="plus" size={12} />
                Add New Institute in {city.city}
              </span>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {createError && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {createError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <FormField label="Institute / University Name *">
                  <TextInput
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. MIT World Peace University"
                    disabled={isCreating}
                    autoFocus
                  />
                </FormField>
              </div>

              <div className="sm:col-span-3">
                <FormField label="Logo / Image (Optional)">
                  <div className="flex items-center gap-2">
                    {newPreviewUrl ? (
                      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={newPreviewUrl}
                          alt="Preview"
                          className="w-7 h-7 rounded object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setNewFile(null);
                            if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl);
                            setNewPreviewUrl(null);
                          }}
                          className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer transition">
                        Choose Image
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/svg+xml"
                          onChange={handleNewFileChange}
                          disabled={isCreating}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </FormField>
              </div>

              <div className="sm:col-span-2 flex items-center gap-2 pb-2">
                <input
                  type="checkbox"
                  id="new-inst-active"
                  checked={newIsActive}
                  onChange={(e) => setNewIsActive(e.target.checked)}
                  disabled={isCreating}
                  className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500 border-slate-300 transition cursor-pointer"
                />
                <label
                  htmlFor="new-inst-active"
                  className="text-xs font-semibold text-slate-700 cursor-pointer select-none"
                >
                  Active
                </label>
              </div>

              <div className="sm:col-span-2 flex items-center gap-2">
                <Btn
                  variant="brand"
                  size="sm"
                  type="submit"
                  disabled={isCreating}
                  className="w-full"
                >
                  {isCreating ? "Saving…" : "Save"}
                </Btn>
              </div>
            </div>
          </form>
        )}

        {/* Delete Confirmation Card */}
        {deletingInstitute && (
          <div className="p-4 bg-rose-50 border-b border-rose-200 space-y-2 animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-900">
                Confirm Deletion of Institute
              </span>
              <button
                type="button"
                onClick={() => setDeletingInstitute(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <Icon name="x" size={13} />
              </button>
            </div>

            <p className="text-xs text-rose-800">
              Are you sure you want to permanently delete{" "}
              <strong>&ldquo;{deletingInstitute.name}&rdquo;</strong>?
            </p>

            {deleteError && (
              <p className="text-xs font-semibold text-rose-700 bg-white p-2 rounded border border-rose-200">
                {deleteError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <Btn
                variant="ghost"
                size="sm"
                onClick={() => setDeletingInstitute(null)}
                disabled={isDeleting}
              >
                Cancel
              </Btn>
              <Btn
                variant="danger"
                size="sm"
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting…" : "Confirm Delete"}
              </Btn>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="p-3 sm:px-5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/40">
          <div className="relative flex-1 max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={13} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter institutes in this city…"
              className="pl-8 text-xs py-1.5"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
              >
                <Icon name="x" size={12} />
              </button>
            )}
          </div>

          <Btn
            variant="ghost"
            size="sm"
            onClick={() => loadInstitutes()}
            disabled={isLoadingInstitutes}
            title="Refresh"
          >
            <span
              className={`inline-block transition-transform duration-500 ${
                isLoadingInstitutes ? "rotate-180" : ""
              }`}
            >
              <Icon name="refresh" size={12} />
            </span>
          </Btn>
        </div>

        {/* Server Error Alert */}
        {institutesError && (
          <div className="p-3 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>{institutesError}</span>
            <Btn variant="danger" size="sm" onClick={() => loadInstitutes()}>
              Retry
            </Btn>
          </div>
        )}

        {/* Table Content */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider sticky top-0 z-10">
                <th className="py-2.5 px-4 w-14">Image</th>
                <th className="py-2.5 px-4">Institute Name & Slug</th>
                <th className="py-2.5 px-4 w-28">Status</th>
                <th className="py-2.5 px-4 w-32">Created</th>
                <th className="py-2.5 px-4 text-right w-36">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoadingInstitutes && cityInstitutes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="inline-block animate-spin text-sky-500">
                        <Icon name="refresh" size={18} />
                      </span>
                      <span className="text-xs font-medium">Loading institutes…</span>
                    </div>
                  </td>
                </tr>
              ) : cityInstitutes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                        <Icon name="school" size={20} />
                      </div>
                      <p className="text-xs font-bold text-slate-700">No institutes found</p>
                      <p className="text-[11px] text-slate-400">
                        {search.trim()
                          ? `No institutes match "${search}" in ${city.city}.`
                          : `No institutes have been registered for ${city.city} yet.`}
                      </p>
                      {!search.trim() && (
                        <Btn
                          variant="brand"
                          size="sm"
                          onClick={() => {
                            setIsAdding(true);
                            setNewName("");
                          }}
                          className="mt-1"
                        >
                          <Icon name="plus" size={12} />
                          <span>Add First Institute</span>
                        </Btn>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                cityInstitutes.map((item) => {
                  const isEditingThis = editingId === item.id;
                  const isTogglingThis = togglingId === item.id;
                  const createdFormatted = item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "—";
                  const imageUrl = getMediaUrl(item.image?.url || item.image?.publickey);

                  if (isEditingThis) {
                    const editDisplayUrl =
                      editPreviewUrl ||
                      (!editRemoveImage
                        ? getMediaUrl(editExistingImage?.url || editExistingImage?.publickey)
                        : null);

                    return (
                      <tr key={item.id} className="bg-sky-50/40">
                        <td className="py-2 px-4">
                          <div className="flex flex-col items-start gap-1">
                            {editDisplayUrl ? (
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-white">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={editDisplayUrl}
                                  alt={editName}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                                <Icon name="school" size={15} />
                              </div>
                            )}
                            <div className="flex items-center gap-1.5 text-[10px]">
                              <label className="text-sky-700 font-semibold hover:underline cursor-pointer">
                                {editDisplayUrl ? "Replace" : "Upload"}
                                <input
                                  type="file"
                                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                  onChange={handleEditFileChange}
                                  disabled={isUpdating}
                                  className="hidden"
                                />
                              </label>
                              {editDisplayUrl && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditFile(null);
                                    if (editPreviewUrl) URL.revokeObjectURL(editPreviewUrl);
                                    setEditPreviewUrl(null);
                                    setEditExistingImage(null);
                                    setEditRemoveImage(true);
                                  }}
                                  className="text-rose-600 font-semibold hover:underline cursor-pointer"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-4" colSpan={2}>
                          <div className="flex items-center gap-2">
                            <TextInput
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              disabled={isUpdating}
                              className="text-xs py-1"
                              autoFocus
                            />
                            <div className="flex items-center gap-1.5 shrink-0">
                              <input
                                type="checkbox"
                                id={`edit-inst-act-${item.id}`}
                                checked={editIsActive}
                                onChange={(e) => setEditIsActive(e.target.checked)}
                                disabled={isUpdating}
                                className="w-3.5 h-3.5 rounded text-orange-600 focus:ring-orange-500 border-slate-300"
                              />
                              <label
                                htmlFor={`edit-inst-act-${item.id}`}
                                className="text-[11px] font-semibold text-slate-700"
                              >
                                Active
                              </label>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-4 text-slate-400 text-[11px]">Editing…</td>
                        <td className="py-2 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <Btn
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingId(null)}
                              disabled={isUpdating}
                            >
                              Cancel
                            </Btn>
                            <Btn
                              variant="brand"
                              size="sm"
                              onClick={() => handleEditSubmit(item.id)}
                              disabled={isUpdating}
                            >
                              {isUpdating ? "Saving…" : "Save"}
                            </Btn>
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 transition-colors group select-text"
                    >
                      <td className="py-2.5 px-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                          {imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Icon name="school" size={16} className="text-slate-400" />
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-4 min-w-[180px]">
                        <div className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors flex items-center gap-1.5">
                          <Icon name="school" size={12} className="text-sky-500 shrink-0" />
                          <span>{item.name}</span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 ml-4.5">
                          /{item.slug}
                        </div>
                      </td>

                      <td className="py-2.5 px-4">
                        <Chip tone={item.isActive ? "mint" : "rose"} dot>
                          {item.isActive ? "Active" : "Inactive"}
                        </Chip>
                      </td>

                      <td className="py-2.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">
                        {createdFormatted}
                      </td>

                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(item)}
                            disabled={isTogglingThis}
                            title={item.isActive ? "Deactivate" : "Activate"}
                            className={`p-1.5 rounded-lg border transition cursor-pointer disabled:opacity-50 ${
                              item.isActive
                                ? "border-slate-200 text-slate-600 hover:text-amber-700 hover:bg-amber-50"
                                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            {isTogglingThis ? (
                              <span className="inline-block animate-spin">
                                <Icon name="refresh" size={12} />
                              </span>
                            ) : (
                              <Icon name={item.isActive ? "x" : "check"} size={12} />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            title="Edit institute"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="pen" size={12} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setDeletingInstitute(item);
                              setDeleteError(null);
                            }}
                            title="Delete institute"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          >
                            <Icon name="trash" size={12} />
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

        {/* Footer */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div>
            Showing <strong>{cityInstitutes.length}</strong> institutes in{" "}
            <strong className="text-slate-700">{city.city}</strong>
          </div>
          <Btn variant="ghost" size="sm" onClick={onClose}>
            Close
          </Btn>
        </div>
      </div>
    </div>
  );
}
