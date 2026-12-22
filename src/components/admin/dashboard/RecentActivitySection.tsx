"use client";

import React from "react";
import Link from "next/link";
import { Card, Chip, Avatar, Btn } from "../ui/AdminUI";
import Icon from "../ui/AdminIcons";
import type { RecentCustomerActivityItem } from "@/types/dashboard.types";

export interface RecentActivitySectionProps {
  customerActivity?: RecentCustomerActivityItem[];
  loading?: boolean;
}

export default function RecentActivitySection({
  customerActivity = [],
  loading = false,
}: RecentActivitySectionProps) {
  const getStatusTone = (status: "new" | "read" | "complete") => {
    switch (status) {
      case "new":
        return "amber" as const;
      case "read":
        return "sea" as const;
      case "complete":
        return "mint" as const;
      default:
        return "slate" as const;
    }
  };

  const formatActivityDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Recent";
    }
  };

  return (
    <Card className="overflow-hidden p-0!">
      {/* Section Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <div className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white shadow-sm">
            Recent Customer Activity ({customerActivity.length})
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/enquiries">
            <Btn variant="ghost" size="sm">
              View Enquiries
            </Btn>
          </Link>
          <Link href="/admin/booked-visits">
            <Btn variant="ghost" size="sm">
              View Visits
            </Btn>
          </Link>
        </div>
      </div>

      {/* Table Content (No Column Headers, No Pagination) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-16 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="inline-block animate-spin text-orange-500">
                      <Icon name="refresh" size={20} />
                    </span>
                    <span className="text-xs font-medium">
                      Loading recent customer activity…
                    </span>
                  </div>
                </td>
              </tr>
            ) : customerActivity.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto text-slate-400">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                      <Icon name="mail" size={24} />
                    </div>
                    <p className="text-sm font-bold text-slate-700">
                      No recent activity found
                    </p>
                    <p className="text-xs text-slate-400">
                      No recent inquiries or scheduled visits found.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              customerActivity.map((item) => {
                const isVisit = item.activityType === "Visit Request";
                const targetRoute = isVisit ? "/admin/booked-visits" : "/admin/enquiries";

                return (
                  <tr
                    key={`${item.activityType}-${item.id}`}
                    className="hover:bg-slate-50/70 transition-colors group select-text"
                  >
                    {/* Customer */}
                    <td className="py-3 px-4 min-w-[180px]">
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar name={item.customerName} size={36} ring />
                        <div className="min-w-0">
                          <Link
                            href={targetRoute}
                            className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition-colors truncate block"
                          >
                            {item.customerName}
                          </Link>
                          <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                            {item.contactNumber}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Activity Type */}
                    <td className="py-3 px-4 whitespace-nowrap">
                      <Chip
                        tone={isVisit ? "mint" : "sea"}
                        className="text-[10px] py-0.5 px-2.5 uppercase tracking-wider"
                      >
                        {item.activityType}
                      </Chip>
                    </td>

                    {/* Location */}
                    <td className="py-3 px-4 min-w-[140px]">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                        <Icon name="pin" size={12} className="text-slate-400 shrink-0" />
                        <span className="truncate max-w-[180px]">{item.location}</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4 whitespace-nowrap">
                      <Chip tone={getStatusTone(item.status)} dot>
                        <span className="capitalize">{item.status}</span>
                      </Chip>
                    </td>

                    {/* Created At */}
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap text-right">
                      {formatActivityDate(item.createdAt)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
