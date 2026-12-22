"use client";

import React, { useState } from "react";
import { useLeadStore } from "@/store/useLeadStore";
import { Btn, FormField, TextInput } from "../ui/AdminUI";
import Icon from "../ui/AdminIcons";
import {
  BOOKED_VISIT_STATUSES,
  BOOKED_VISIT_STATUS_LABELS,
  type SafeBookedVisit,
  type BookedVisitStatus,
  type UpdateBookedVisitInput,
} from "@/types/booked-visit.types";

export interface EditBookedVisitProps {
  open: boolean;
  visit: SafeBookedVisit | null;
  onClose: () => void;
  onSuccess: () => void;
}

function toDateInputValue(isoDate?: string): string {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}

export default function EditBookedVisit({
  open,
  visit,
  onClose,
  onSuccess,
}: EditBookedVisitProps) {
  const { updateBookedVisit } = useLeadStore();

  const [name, setName] = useState(visit?.name || "");
  const [number, setNumber] = useState(visit?.number || "");
  const [email, setEmail] = useState(visit?.email || "");
  const [collegeName, setCollegeName] = useState(visit?.collegeName || "");
  const [hostelCity, setHostelCity] = useState(visit?.hostelCity || "");
  const [wantToVisit, setWantToVisit] = useState(toDateInputValue(visit?.wantToVisit));
  const [status, setStatus] = useState<BookedVisitStatus>(visit?.status || "new");

  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open || !visit) return null;

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientErrors({});
    setApiError(null);

    const errors: Record<string, string> = {};

    if (!name.trim()) {
      errors.name = "Visitor name is required.";
    }

    if (!number.trim() || number.trim().length < 7) {
      errors.number = "A valid phone number (at least 7 characters) is required.";
    }

    if (email.trim()) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!hostelCity.trim()) {
      errors.hostelCity = "Hostel city is required.";
    }

    if (!collegeName.trim()) {
      errors.collegeName = "College / University name is required.";
    }

    if (!wantToVisit) {
      errors.wantToVisit = "Scheduled visit date is required.";
    }

    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      return;
    }

    setIsSubmitting(true);

    const payload: UpdateBookedVisitInput = {
      name: name.trim(),
      number: number.trim(),
      email: email.trim() || null,
      hostelCity: hostelCity.trim(),
      collegeName: collegeName.trim(),
      wantToVisit,
      status,
    };

    try {
      const res = await updateBookedVisit(visit.id, payload);
      if (res.success) {
        onSuccess();
        onClose();
      } else {
        setApiError(res.message || "Failed to update visit. Please check your inputs.");
      }
    } catch {
      setApiError("An unexpected server error occurred while updating visit.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          handleClose();
        }
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8 animate-in zoom-in-95 duration-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Icon name="pen" size={16} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Edit Visit Booking
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Update visitor schedule or contact information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Close"
          >
            <Icon name="x" size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {apiError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2.5 shadow-2xs">
                <span className="text-rose-500 shrink-0 font-bold">!</span>
                <span className="leading-relaxed">{apiError}</span>
              </div>
            )}

            <FormField label="Visitor Full Name *" error={clientErrors.name}>
              <TextInput
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Visitor full name"
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="Mobile Number *" error={clientErrors.number}>
              <TextInput
                type="tel"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="+91 98765 43210"
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="Email Address (Optional)" error={clientErrors.email}>
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. visitor@example.com"
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="Hostel City *" error={clientErrors.hostelCity}>
              <TextInput
                value={hostelCity}
                onChange={(e) => setHostelCity(e.target.value)}
                placeholder="e.g. Pune, Mumbai, Noida"
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="College / University Name *" error={clientErrors.collegeName}>
              <TextInput
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="College or university name"
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="Scheduled Visit Date *" error={clientErrors.wantToVisit}>
              <TextInput
                type="date"
                value={wantToVisit}
                onChange={(e) => setWantToVisit(e.target.value)}
                disabled={isSubmitting}
              />
            </FormField>

            <FormField label="Lead Status *">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as BookedVisitStatus)}
                disabled={isSubmitting}
                className="w-full text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition cursor-pointer"
              >
                {BOOKED_VISIT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {BOOKED_VISIT_STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <Btn variant="ghost" size="md" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Btn>
            <Btn variant="brand" size="md" type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span className="inline-block animate-spin">
                    <Icon name="refresh" size={13} />
                  </span>
                  <span>Updating…</span>
                </>
              ) : (
                <>
                  <Icon name="check" size={13} />
                  <span>Save Changes</span>
                </>
              )}
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
}
