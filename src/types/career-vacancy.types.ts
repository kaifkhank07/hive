import type { PaginationMeta } from "./general.types";
import type { SafeCity } from "./city.types";

export interface PublicCareerVacancyLocation {
  id: string;
  city: string;
  slug: string;
}

export interface SafeCareerVacancy {
  id: string;
  title: string;
  slug: string;
  locations: (string | SafeCity)[];
  summary: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PublicCareerVacancy {
  id: string;
  title: string;
  slug: string;
  locations: PublicCareerVacancyLocation[];
  summary: string;
  sortOrder: number;
}

export interface CreateCareerVacancyInput {
  title: string;
  locations: string[];
  summary: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface UpdateCareerVacancyInput {
  title?: string;
  locations?: string[];
  summary?: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface CareerVacancyQueryParams {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
  sortBy?: "sortOrder" | "title" | "createdAt";
  sortOrderDir?: "asc" | "desc";
}

export interface PaginatedCareerVacanciesResult {
  items: SafeCareerVacancy[];
  pagination: PaginationMeta;
}
