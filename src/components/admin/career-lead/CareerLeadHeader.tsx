"use client";

import React from "react";
import { PageHead, Btn } from "../ui/AdminUI";
import Icon from "../ui/AdminIcons";

export interface CareerLeadHeaderProps {
  title?: string;
  sub?: string;
  totalCount?: number;
  onRefresh?: () => void;
  refreshing?: boolean;
}

export default function CareerLeadHeader({
  title = "Career Applications",
  sub = "Review candidate applications, associated open teams, and download submitted resumes.",
  totalCount,
  onRefresh,
  refreshing = false,
}: CareerLeadHeaderProps) {
  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const eyebrowText =
    typeof totalCount === "number"
      ? `Careers · ${totalCount} ${totalCount === 1 ? "Application" : "Applications"}`
      : todayFormatted;

  return (
    <PageHead
      eyebrow={eyebrowText}
      title={title}
      sub={sub}
      actions={
        onRefresh ? (
          <Btn
            variant="ghost"
            size="sm"
            onClick={onRefresh}
            disabled={refreshing}
            title="Refresh applications"
          >
            <span
              className={`inline-block transition-transform duration-500 ${refreshing ? "rotate-180" : ""
                }`}
            >
              <Icon name="refresh" size={13} />
            </span>
            <span>{refreshing ? "Refreshing…" : "Refresh"}</span>
          </Btn>
        ) : undefined
      }
    />
  );
}
