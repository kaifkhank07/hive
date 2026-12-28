"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useCareerStore } from "@/store/useCareerStore";
import { getMediaUrl } from "@/lib/media";
import {
  CAREER_LEAD_STATUSES,
  CAREER_LEAD_STATUS_LABELS,
  type CareerLeadStatus,
  type SafeCareerLead,
} from "@/types/career-lead.types";
import { Card, Btn, TextInput } from "@/components/admin/ui/AdminUI";
import { Icon } from "@/components/admin/ui/AdminIcons";
import CareerLeadHeader from "@/components/admin/career-lead/CareerLeadHeader";
import CareerLeadDetails from "@/components/admin/career-lead/CareerLeadDetails";
import DeleteCareerLead from "@/components/admin/career-lead/DeleteCareerLead";

const PAGE_LIMIT = 15;
type StatusFilter = "all" | CareerLeadStatus;

export default function CareerLeadManage() {
  const {
    careerLeads,
    careerLeadsPagination,
    isLoadingCareerLeads,
    careerLeadsError,
    fetchCareerLeads,
    updateCareerLead,
    vacancies,
    fetchVacancies,
  } = useCareerStore();

  // Filters & Pagination state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [vacancyFilter, setVacancyFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"createdAt" | "name" | "status">("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  // Modals state
  const [selectedLead, setSelectedLead] = useState<SafeCareerLead | null>(null);
  const [deletingLead, setDeletingLead] = useState<SafeCareerLead | null>(null);

  // Inline status update & toast
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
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
    void fetchVacancies({ page: 1, limit: 100, sortBy: "sortOrder", sortOrderDir: "asc" });
  }, [fetchVacancies]);

  const loadLeads = useCallback(async () => {
    await fetchCareerLeads({
      page,
      limit: PAGE_LIMIT,
      search: debouncedSearch || undefined,
      status: statusFilter !== "all" ? statusFilter : undefined,
      vacancy: vacancyFilter !== "all" ? vacancyFilter : undefined,
      sortBy,
      sortOrderDir: sortOrder,
    });
  }, [
    page,
    debouncedSearch,
    statusFilter,
    vacancyFilter,
    sortBy,
    sortOrder,
    fetchCareerLeads,
  ]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadLeads();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadLeads]);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const handleStatusChange = async (
    lead: SafeCareerLead,
    newStatus: CareerLeadStatus
  ) => {
    if (lead.status === newStatus || updatingStatusId) return;
    setUpdatingStatusId(lead.id);
    const res = await updateCareerLead(lead.id, { status: newStatus });
    setUpdatingStatusId(null);

    if (res.success) {
      showToast(
        "success",
        `Status for "${lead.name}" updated to ${CAREER_LEAD_STATUS_LABELS[newStatus]}.`
      );
      if (selectedLead?.id === lead.id && res.data) {
        setSelectedLead(res.data);
      }
    } else {
      showToast("error", res.message || "Failed to update application status.");
    }
  };

  const hasActiveFilters =
    search.trim().length > 0 ||
    statusFilter !== "all" ||
    vacancyFilter !== "all" ||
    sortBy !== "createdAt" ||
    sortOrder !== "desc";

  return (
    <div className="space-y-6">
      {/* Header */}
      <CareerLeadHeader
        totalCount={careerLeadsPagination?.total ?? careerLeads.length}
        refreshing={isLoadingCareerLeads}
        onRefresh={() => void loadLeads()}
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
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Icon name="search" size={14} />
            </div>
            <TextInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search applicant name or email…"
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
            {/* Vacancy Filter */}
            <select
              value={vacancyFilter}
              onChange={(e) => {
                setVacancyFilter(e.target.value);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="all">All Vacancies</option>
              {vacancies.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="all">All Statuses</option>
              {CAREER_LEAD_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {CAREER_LEAD_STATUS_LABELS[st]}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [by, order] = e.target.value.split("-") as [
                  "createdAt" | "name" | "status",
                  "asc" | "desc",
                ];
                setSortBy(by);
                setSortOrder(order);
                setPage(1);
              }}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer"
            >
              <option value="createdAt-desc">Sort: Newest First</option>
              <option value="createdAt-asc">Sort: Oldest First</option>
              <option value="name-asc">Sort: Applicant (A–Z)</option>
              <option value="status-asc">Sort: Status</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDebouncedSearch("");
                  setStatusFilter("all");
                  setVacancyFilter("all");
                  setSortBy("createdAt");
                  setSortOrder("desc");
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
        {careerLeadsError && (
          <div className="p-4 bg-rose-50 border-b border-rose-100 text-rose-700 text-xs font-medium flex items-center justify-between">
            <span>{careerLeadsError}</span>
            <Btn variant="danger" size="sm" onClick={() => void loadLeads()}>
              Retry
            </Btn>
          </div>
        )}

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Applicant</th>
                <th className="py-3.5 px-4">Vacancy / Team</th>
                <th className="py-3.5 px-4">Resume</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Applied On</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoadingCareerLeads && careerLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="inline-block animate-spin text-orange-500">
                        <Icon name="refresh" size={20} />
                      </span>
                      <span className="text-xs font-medium">Loading applications…</span>
                    </div>
                  </td>
                </tr>
              ) : careerLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                        <Icon name="users" size={24} />
                      </div>
                      <p className="text-sm font-bold text-slate-700">No applications found</p>
                      <p className="text-xs text-slate-400">
                        {debouncedSearch || statusFilter !== "all" || vacancyFilter !== "all"
                          ? "Try adjusting your search or filter criteria."
                          : "Applications submitted on the Careers page will appear here."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                careerLeads.map((item) => {
                  const vacancyTitle =
                    typeof item.vacancy === "object" && item.vacancy
                      ? item.vacancy.title
                      : "—";
                  const vacancyLocations =
                    typeof item.vacancy === "object" && item.vacancy
                      ? (item.vacancy.locations || [])
                        .map((loc) =>
                          typeof loc === "object" && loc !== null
                            ? loc.city
                            : String(loc)
                        )
                        .filter(Boolean)
                        .join(" · ")
                      : "";
                  const resumeUrl = getMediaUrl(item.resume?.url);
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
                        <div className="font-bold text-slate-900 text-sm">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {item.email}
                        </div>
                      </td>

                      <td className="py-3 px-4 min-w-[180px]">
                        <div className="font-semibold text-slate-800">
                          {vacancyTitle}
                        </div>
                        {vacancyLocations && (
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {vacancyLocations}
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        {resumeUrl ? (
                          <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/80 hover:bg-sky-100 text-sky-700 border border-sky-200/60 font-semibold text-xs transition"
                          >
                            <Icon name="fileText" size={12} />
                            <span>View PDF</span>
                          </a>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="relative inline-flex items-center">
                          <select
                            value={item.status || "new"}
                            disabled={updatingStatusId === item.id}
                            onChange={(e) =>
                              void handleStatusChange(
                                item,
                                e.target.value as CareerLeadStatus
                              )
                            }
                            className={`text-xs font-semibold rounded-lg px-2.5 py-1 border transition cursor-pointer appearance-none pr-6 ${item.status === "new"
                              ? "bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100"
                              : item.status === "read"
                                ? "bg-sky-50 text-sky-800 border-sky-300 hover:bg-sky-100"
                                : "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                              } ${updatingStatusId === item.id ? "opacity-50 cursor-wait" : ""}`}
                            aria-label={`Change status for ${item.name}`}
                          >
                            {CAREER_LEAD_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {CAREER_LEAD_STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1.5 text-slate-500">
                            <Icon name="chev" size={10} />
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {createdFormatted}
                      </td>

                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedLead(item)}
                            title="View Application Details"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Icon name="eye" size={13} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingLead(item)}
                            title="Delete Application"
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
        {careerLeadsPagination && careerLeadsPagination.total > 0 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/40 text-xs text-slate-500">
            <div>
              Showing{" "}
              <strong className="text-slate-800 font-semibold">
                {(careerLeadsPagination.page - 1) * careerLeadsPagination.limit + 1}
              </strong>{" "}
              to{" "}
              <strong className="text-slate-800 font-semibold">
                {Math.min(
                  careerLeadsPagination.page * careerLeadsPagination.limit,
                  careerLeadsPagination.total
                )}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800 font-semibold">
                {careerLeadsPagination.total}
              </strong>{" "}
              applications
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={careerLeadsPagination.page <= 1 || isLoadingCareerLeads}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Previous
              </button>

              <span className="px-3 py-1.5 font-semibold text-slate-700">
                Page {careerLeadsPagination.page} of {careerLeadsPagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  careerLeadsPagination.page >= careerLeadsPagination.totalPages ||
                  isLoadingCareerLeads
                }
                onClick={() =>
                  setPage((p) =>
                    Math.min(careerLeadsPagination.totalPages, p + 1)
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
      {selectedLead && (
        <CareerLeadDetails
          key={selectedLead.id}
          open
          lead={selectedLead}
          updatingStatusId={updatingStatusId}
          onStatusChange={(lead, status) => void handleStatusChange(lead, status)}
          onClose={() => setSelectedLead(null)}
        />
      )}

      {deletingLead && (
        <DeleteCareerLead
          key={deletingLead.id}
          open
          lead={deletingLead}
          onClose={() => setDeletingLead(null)}
          onSuccess={() => {
            const name = deletingLead.name;
            setDeletingLead(null);
            if (selectedLead?.id === deletingLead.id) {
              setSelectedLead(null);
            }
            showToast("success", `Application from "${name}" deleted permanently.`);
            void loadLeads();
          }}
        />
      )}
    </div>
  );
}
