import type { IFileOption, PaginationMeta } from "./general.types";
import type { SafeCity } from "./city.types";

export interface SafeInstitute {
  id: string;
  name: string;
  slug: string;
  image?: IFileOption;
  isActive: boolean;
  city: string | SafeCity;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInstituteInput {
  name: string;
  city: string;
  image?: IFileOption;
  isActive?: boolean;
}

export interface UpdateInstituteInput {
  name?: string;
  city?: string;
  image?: IFileOption | null;
  isActive?: boolean;
}

export interface InstituteQueryParams {
  page: number;
  limit: number;
  search?: string;
  city?: string;
  isActive?: boolean;
  sortBy?: "name" | "createdAt";
  sortOrderDir?: "asc" | "desc";
}

export interface PaginatedInstitutesResult {
  items: SafeInstitute[];
  pagination: PaginationMeta;
}

export interface PublicInstitute {
  id: string;
  name: string;
  slug: string;
  image?: IFileOption;
  city: string | SafeCity;
  hostelCount: number;
}

export interface PublicInstituteQueryParams {
  search?: string;
  cityId?: string;
  limit?: number;
}
