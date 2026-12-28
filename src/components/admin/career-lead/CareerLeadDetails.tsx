"use client";

import React from "react";
import { getMediaUrl } from "@/lib/media";
import {
  CAREER_LEAD_STATUSES,
  CAREER_LEAD_STATUS_LABELS,
  type CareerLeadStatus,
  type SafeCareerLead,
} from "@/types/career-lead.types";
import { Btn, Chip } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";

const STATUS_TONE: Record<CareerLeadStatus, "amber" | "sea" | "mint"> = {
  new: "amber",
  read: "sea",
  complete: "mint",
};

export interface CareerLeadDetailsProps {
  open: boolean;
  lead: SafeCareerLead | null;
  updatingStatusId: string | null;
  onStatusChange: (lead: SafeCareerLead, newStatus: CareerLeadStatus) => void;
  onClose: () => void;
}

export default function CareerLeadDetails({
  open,
  lead,
  updatingStatusId,
  onStatusChange,
  onClose,
}: CareerLeadDetailsProps) {
  if (!open || !lead) return null;

  const resumeUrl = getMediaUrl(lead.resume?.url);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Icon name="users" size={17} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Application Details
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Submitted{" "}
                {new Date(lead.createdAt).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <Icon name="x" size={15} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Applicant Name
              </span>
              <p className="text-sm font-bold text-slate-900">{lead.name}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Email
              </span>
              <p className="text-sm font-semibold text-slate-800 break-all">
                {lead.email}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Applied Vacancy / Team
            </span>
            <p className="text-sm font-bold text-slate-900">
              {typeof lead.vacancy === "object" && lead.vacancy
                ? (() => {
                  const locs = (lead.vacancy.locations || [])
                    .map((loc) =>
                      typeof loc === "object" && loc !== null
                        ? loc.city
                        : String(loc)
                    )
                    .filter(Boolean)
                    .join(" · ");
                  return locs
                    ? `${lead.vacancy.title} (${locs})`
                    : lead.vacancy.title;
                })()
                : "—"}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Resume Attachment
              </span>
              <span className="text-xs font-medium text-slate-600">
                PDF document stored on S3
              </span>
            </div>
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition"
              >
                <Icon name="fileText" size={13} />
                <span>Open Resume</span>
              </a>
            ) : (
              <span className="text-slate-400">Unavailable</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="font-bold text-slate-600">Status</span>
            <div className="flex items-center gap-2">
              <Chip tone={STATUS_TONE[lead.status]} dot>
                {CAREER_LEAD_STATUS_LABELS[lead.status]}
              </Chip>
              <select
                value={lead.status}
                disabled={updatingStatusId === lead.id}
                onChange={(e) =>
                  onStatusChange(lead, e.target.value as CareerLeadStatus)
                }
                className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 cursor-pointer"
              >
                {CAREER_LEAD_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {CAREER_LEAD_STATUS_LABELS[st]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Btn variant="ghost" size="md" onClick={onClose}>
            Close
          </Btn>
        </div>
      </div>
    </div>
  );
}
