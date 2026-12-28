"use client";

import React, { useState } from "react";
import { useCareerStore } from "@/store/useCareerStore";
import { useMasterStore } from "@/store/useMasterStore";
import type { SafeCareerVacancy } from "@/types/career-vacancy.types";
import { Btn, FormField, TextInput } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";

export interface EditCareerVacancyProps {
  open: boolean;
  vacancy: SafeCareerVacancy | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditCareerVacancy({
  open,
  vacancy,
  onClose,
  onSuccess,
}: EditCareerVacancyProps) {
  const { updateVacancy } = useCareerStore();
  const { cities, isLoadingCities } = useMasterStore();

  const [title, setTitle] = useState(vacancy?.title ?? "");
  const [locationIds, setLocationIds] = useState<string[]>(() =>
    (vacancy?.locations || []).map((loc) =>
      typeof loc === "object" && loc !== null ? loc.id : String(loc)
    )
  );
  const [summary, setSummary] = useState(vacancy?.summary ?? "");
  const [sortOrder, setSortOrder] = useState<number>(vacancy?.sortOrder ?? 0);
  const [isActive, setIsActive] = useState(vacancy?.isActive ?? true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open || !vacancy) return null;

  const handleToggleLocation = (cityId: string) => {
    setLocationIds((prev) =>
      prev.includes(cityId) ? prev.filter((id) => id !== cityId) : [...prev, cityId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Vacancy title is required.");
      return;
    }
    if (locationIds.length === 0) {
      setError("Please select at least one city.");
      return;
    }
    if (!summary.trim()) {
      setError("Vacancy summary is required.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const res = await updateVacancy(vacancy.id, {
      title: title.trim(),
      locations: locationIds,
      summary: summary.trim(),
      sortOrder: Number.isFinite(sortOrder) ? Math.max(0, sortOrder) : 0,
      isActive,
    });

    setIsSubmitting(false);

    if (res.success) {
      onSuccess();
    } else {
      setError(res.message || "Failed to update career vacancy.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <Icon name="star" size={17} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Edit Career Vacancy
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Update team title, locations, summary, or visibility
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Close"
          >
            <Icon name="x" size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <FormField label="Team / Vacancy Title *">
            <TextInput
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Community & operations"
              disabled={isSubmitting}
              required
            />
          </FormField>

          <FormField label="Sort Order">
            <TextInput
              type="number"
              min={0}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value || 0))}
              disabled={isSubmitting}
            />
          </FormField>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Locations (Cities) * ({locationIds.length} Selected)
              </label>
              {cities.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (locationIds.length === cities.length) {
                      setLocationIds([]);
                    } else {
                      setLocationIds(cities.map((c) => c.id));
                    }
                  }}
                  className="text-xs text-orange-600 font-bold hover:underline cursor-pointer"
                >
                  {locationIds.length === cities.length ? "Deselect All" : "Select All"}
                </button>
              )}
            </div>

            {isLoadingCities && cities.length === 0 ? (
              <p className="text-xs text-slate-400 italic p-3 border border-dashed border-slate-200 rounded-xl text-center">
                Loading cities…
              </p>
            ) : cities.length === 0 ? (
              <p className="text-xs text-slate-400 italic p-3 border border-dashed border-slate-200 rounded-xl text-center">
                No cities found. Add cities under City Management first.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto p-1">
                {cities.map((city) => {
                  const isSelected = locationIds.includes(city.id);
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleToggleLocation(city.id)}
                      disabled={isSubmitting}
                      className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition text-left cursor-pointer ${isSelected
                          ? "bg-orange-50 border-orange-300 text-orange-950 font-bold"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 border ${isSelected
                            ? "bg-orange-500 border-orange-500 text-white"
                            : "border-slate-300 bg-white"
                          }`}
                      >
                        {isSelected && <span className="text-[9px]">✓</span>}
                      </span>
                      <span className="truncate">{city.city}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <FormField label="Role Summary *">
            <textarea
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe the responsibilities and team focus…"
              disabled={isSubmitting}
              required
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition"
            />
          </FormField>

          <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              disabled={isSubmitting}
              className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
            />
            <span>Active (visible on public Careers page)</span>
          </label>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <Btn
              variant="ghost"
              size="md"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Btn>
            <Btn type="submit" variant="brand" size="md" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : "Save Changes"}
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
}
