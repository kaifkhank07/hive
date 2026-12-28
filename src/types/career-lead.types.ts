import type { IFileOption, PaginationMeta } from "./general.types";
import type { SafeCareerVacancy } from "./career-vacancy.types";

export const CAREER_LEAD_STATUSES = ["new", "read", "complete"] as const;
export type CareerLeadStatus = (typeof CAREER_LEAD_STATUSES)[number];

export const CAREER_LEAD_STATUS_LABELS: Record<CareerLeadStatus, string> = {
  new: "New",
  read: "Read",
  complete: "Complete",
};

export interface SafeCareerLead {
  id: string;
  name: string;
  email: string;
  vacancy: string | SafeCareerVacancy;
  resume: IFileOption;
  status: CareerLeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCareerLeadInput {
  name: string;
  email: string;
  vacancy: string;
  resume: IFileOption;
  status?: CareerLeadStatus;
}

export interface UpdateCareerLeadInput {
  status?: CareerLeadStatus;
}

export interface CareerLeadQueryParams {
  page: number;
  limit: number;
  search?: string;
  vacancy?: string;
  status?: CareerLeadStatus | "all" | string;
  sortBy?: "createdAt" | "name" | "status";
  sortOrderDir?: "asc" | "desc";
}

export interface PaginatedCareerLeadsResult {
  items: SafeCareerLead[];
  pagination: PaginationMeta;
}
