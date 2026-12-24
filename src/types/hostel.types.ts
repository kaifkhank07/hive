import type { IFileOption, ISeoMetadata, PaginationMeta } from "./general.types";
import type { SafeCity } from "./city.types";
import type { SafeLocality } from "./locality.types";
import type { SafeAmenity } from "./amenity.types";
import type { SafeOccupancy } from "./occupancy.types";
import type { SafeRoom } from "./room.types";
import type { SafeService } from "./service.types";
import type { SafeInstitute } from "./institute.types";
import type { SafeRentFrequency } from "./rent-frequency.types";

export const TENANT_TYPES = ["girls", "boys", "co-ed"] as const;
export type TenantType = (typeof TENANT_TYPES)[number];

export interface IHostelRating {
  star: number;
  userCount: number;
}

export interface IHostelFaq {
  question: string;
  answer: string;
}

export interface IHostelRentInput {
  amount: number;
  frequency: string;
}

export interface SafeHostelRent {
  amount: number;
  frequency: string | SafeRentFrequency;
}

export interface IHostelLocation {
  city: string;
  locality: string | string[];
  address: string;
  mapUrl?: string;
  longitude?: number;
  latitude?: number;
}

export interface SafeHostelLocation {
  city: string | SafeCity;
  locality: (string | SafeLocality)[] | string | SafeLocality;
  address: string;
  mapUrl?: string;
  longitude?: number;
  latitude?: number;
}

export interface IHostelInstituteInput {
  institute: string;
  distance?: string;
}

export interface SafeHostelInstitute {
  institute: string | SafeInstitute;
  distance?: string;
}

export interface SafeHostel {
  id: string;
  _id?: string;
  title: string;
  slug: string;
  subtitle?: string;
  tenantType: TenantType;
  isActive: boolean;
  frontImage: IFileOption;
  galleryImages: IFileOption[];
  rent: SafeHostelRent;
  amenities: (string | SafeAmenity)[];
  occupancy: (string | SafeOccupancy)[];
  room: (string | SafeRoom)[];
  services: (string | SafeService)[];
  institute: SafeHostelInstitute[];
  rating: IHostelRating;
  description: string;
  location: SafeHostelLocation;
  brochure?: IFileOption;
  faqs?: IHostelFaq[];
  metadata?: ISeoMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHostelInput {
  title: string;
  subtitle?: string;
  tenantType: TenantType;
  isActive?: boolean;
  frontImage: IFileOption;
  galleryImages?: IFileOption[];
  rent: IHostelRentInput;
  amenities?: string[];
  occupancy?: string[];
  room?: string[];
  services?: string[];
  institute?: IHostelInstituteInput[];
  rating?: IHostelRating;
  description: string;
  location: IHostelLocation;
  brochure?: IFileOption;
  faqs?: IHostelFaq[];
  metadata?: ISeoMetadata;
}

export interface UpdateHostelInput {
  title?: string;
  subtitle?: string;
  tenantType?: TenantType;
  isActive?: boolean;
  frontImage?: IFileOption;
  galleryImages?: IFileOption[];
  rent?: Partial<IHostelRentInput>;
  amenities?: string[];
  occupancy?: string[];
  room?: string[];
  services?: string[];
  institute?: IHostelInstituteInput[];
  rating?: Partial<IHostelRating>;
  description?: string;
  location?: Partial<IHostelLocation>;
  brochure?: IFileOption | null;
  faqs?: IHostelFaq[];
  metadata?: ISeoMetadata;
}

export interface HostelQueryParams {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
  city?: string;
  locality?: string;
  tenantType?: TenantType;
  amenity?: string;
  occupancy?: string;
  room?: string;
  service?: string;
  institute?: string;
  rentFrequency?: string;
  minRent?: number;
  maxRent?: number;
  sortBy?: "rent" | "title" | "createdAt" | "star";
  sortOrderDir?: "asc" | "desc";
}

export interface PaginatedHostelsResult {
  items: SafeHostel[];
  pagination: PaginationMeta;
}

export interface PublicHostelQueryParams {
  citySlug?: string;
  cityId?: string;
  search?: string;
  tenantType?: string;
  occupancy?: string;
  page?: number;
  limit?: number;
  sortBy?: "rent" | "title" | "createdAt" | "star";
  sortOrderDir?: "asc" | "desc";
}

export interface PublicHostelsResult {
  items: SafeHostel[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  pagination?: PaginationMeta;
}
