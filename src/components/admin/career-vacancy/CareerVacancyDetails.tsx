"use client";

import React from "react";
import type { SafeCareerVacancy } from "@/types/career-vacancy.types";
import { Btn, Chip } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";

export interface CareerVacancyDetailsProps {
  open: boolean;
  vacancy: SafeCareerVacancy | null;
  onClose: () => void;
  onEdit: (vacancy: SafeCareerVacancy) => void;
}

export default function CareerVacancyDetails({
  open,
  vacancy,
  onClose,
  onEdit,
}: CareerVacancyDetailsProps) {
  if (!open || !vacancy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <Icon name="star" size={17} />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-slate-900 tracking-tight truncate">
                {vacancy.title}
              </h3>
              <p className="text-xs font-mono text-slate-500 truncate">
                /{vacancy.slug}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <Icon name="x" size={15} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Status
              </span>
              <Chip tone={vacancy.isActive ? "mint" : "rose"} dot>
                {vacancy.isActive ? "Active" : "Inactive"}
              </Chip>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Display Order
              </span>
              <p className="text-sm font-mono font-bold text-slate-800">
                {vacancy.sortOrder}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Created
              </span>
              <p className="text-xs font-semibold text-slate-700">
                {new Date(vacancy.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Locations ({vacancy.locations?.length || 0})
            </span>
            {vacancy.locations && vacancy.locations.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {vacancy.locations.map((loc, idx) => {
                  const cityName =
                    typeof loc === "object" && loc !== null
                      ? loc.city
                      : String(loc);
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold text-[11px]"
                    >
                      {cityName}
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-slate-400 italic">No cities assigned.</p>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Role Summary
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {vacancy.summary}
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Btn variant="ghost" size="md" onClick={onClose}>
            Close
          </Btn>
          <Btn
            variant="brand"
            size="md"
            onClick={() => {
              onClose();
              onEdit(vacancy);
            }}
          >
            <Icon name="pen" size={13} />
            <span>Edit Vacancy</span>
          </Btn>
        </div>
      </div>
    </div>
  );
}
