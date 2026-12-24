import { create } from "zustand";
import {
  apiFetchJson,
  buildQueryString,
  createMasterApi,
} from "@/lib/admin-api-helpers";
import type { PaginationMeta } from "@/types/general.types";
import type {
  SafeCity,
  CreateCityInput,
  UpdateCityInput,
  CityQueryParams,
  PublicCity,
  PublicCityQueryParams,
} from "@/types/city.types";
import type {
  SafeLocality,
  CreateLocalityInput,
  UpdateLocalityInput,
  LocalityQueryParams,
} from "@/types/locality.types";
import type {
  SafeInstitute,
  CreateInstituteInput,
  UpdateInstituteInput,
  InstituteQueryParams,
  PublicInstitute,
  PublicInstituteQueryParams,
} from "@/types/institute.types";
import type {
  SafeAmenity,
  CreateAmenityInput,
  UpdateAmenityInput,
  AmenityQueryParams,
} from "@/types/amenity.types";
import type {
  SafeService,
  CreateServiceInput,
  UpdateServiceInput,
  ServiceQueryParams,
} from "@/types/service.types";
import type {
  SafeOccupancy,
  CreateOccupancyInput,
  UpdateOccupancyInput,
  OccupancyQueryParams,
  PublicOccupancyQueryParams,
} from "@/types/occupancy.types";
import type {
  SafeRoom,
  CreateRoomInput,
  UpdateRoomInput,
  RoomQueryParams,
} from "@/types/room.types";
import type {
  SafeRentFrequency,
  CreateRentFrequencyInput,
  UpdateRentFrequencyInput,
  RentFrequencyQueryParams,
} from "@/types/rent-frequency.types";

const cityApi = createMasterApi<SafeCity, CreateCityInput, UpdateCityInput, CityQueryParams>("cities", "city");
const localityApi = createMasterApi<SafeLocality, CreateLocalityInput, UpdateLocalityInput, LocalityQueryParams>("localities", "locality");
const instituteApi = createMasterApi<SafeInstitute, CreateInstituteInput, UpdateInstituteInput, InstituteQueryParams>("institutes", "institute");
const amenityApi = createMasterApi<SafeAmenity, CreateAmenityInput, UpdateAmenityInput, AmenityQueryParams>("amenities", "amenity");
const serviceApi = createMasterApi<SafeService, CreateServiceInput, UpdateServiceInput, ServiceQueryParams>("services", "service");
const occupancyApi = createMasterApi<SafeOccupancy, CreateOccupancyInput, UpdateOccupancyInput, OccupancyQueryParams>("occupancies", "occupancy");
const roomApi = createMasterApi<SafeRoom, CreateRoomInput, UpdateRoomInput, RoomQueryParams>("rooms", "room");
const rentFrequencyApi = createMasterApi<SafeRentFrequency, CreateRentFrequencyInput, UpdateRentFrequencyInput, RentFrequencyQueryParams>("rent-frequencies", "rentFrequency");

export interface MasterState {
  // Admin City Module State
  cities: SafeCity[];
  citiesPagination: PaginationMeta | null;
  isLoadingCities: boolean;
  citiesError: string | null;

  // Admin Locality Module State
  localities: SafeLocality[];
  localitiesPagination: PaginationMeta | null;
  isLoadingLocalities: boolean;
  localitiesError: string | null;

  // Admin Institute Module State
  institutes: SafeInstitute[];
  institutesPagination: PaginationMeta | null;
  isLoadingInstitutes: boolean;
  institutesError: string | null;

  // Admin Amenity Module State
  amenities: SafeAmenity[];
  amenitiesPagination: PaginationMeta | null;
  isLoadingAmenities: boolean;
  amenitiesError: string | null;

  // Admin Service Module State
  services: SafeService[];
  servicesPagination: PaginationMeta | null;
  isLoadingServices: boolean;
  servicesError: string | null;

  // Admin Occupancy Module State
  occupancies: SafeOccupancy[];
  occupanciesPagination: PaginationMeta | null;
  isLoadingOccupancies: boolean;
  occupanciesError: string | null;

  // Admin Room Module State
  rooms: SafeRoom[];
  roomsPagination: PaginationMeta | null;
  isLoadingRooms: boolean;
  roomsError: string | null;

  // Admin Rent Frequency Module State
  rentFrequencies: SafeRentFrequency[];
  rentFrequenciesPagination: PaginationMeta | null;
  isLoadingRentFrequencies: boolean;
  rentFrequenciesError: string | null;

  // Public Master Data Module State
  publicCities: PublicCity[];
  isLoadingPublicCities: boolean;
  publicCitiesError: string | null;

  publicInstitutes: PublicInstitute[];
  isLoadingPublicInstitutes: boolean;
  publicInstitutesError: string | null;

  latestInstitutes: PublicInstitute[];
  isLoadingLatestInstitutes: boolean;
  latestInstitutesError: string | null;

  publicOccupancies: SafeOccupancy[];
  isLoadingPublicOccupancies: boolean;
  publicOccupanciesError: string | null;

  publicLocalities: SafeLocality[];
  isLoadingPublicLocalities: boolean;
  publicLocalitiesError: string | null;

  publicRooms: SafeRoom[];
  isLoadingPublicRooms: boolean;
  publicRoomsError: string | null;

  publicAmenities: SafeAmenity[];
  isLoadingPublicAmenities: boolean;
  publicAmenitiesError: string | null;

  // Global Mutation State
  isMutating: boolean;
  error: string | null;

  // Admin City Actions
  fetchCities: (params?: Partial<CityQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createCity: (input: CreateCityInput | FormData) => Promise<{ success: boolean; data?: SafeCity; message?: string }>;
  updateCity: (id: string, input: UpdateCityInput | FormData) => Promise<{ success: boolean; data?: SafeCity; message?: string }>;
  deleteCity: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Locality Actions
  fetchLocalities: (params?: Partial<LocalityQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createLocality: (input: CreateLocalityInput) => Promise<{ success: boolean; data?: SafeLocality; message?: string }>;
  updateLocality: (id: string, input: UpdateLocalityInput) => Promise<{ success: boolean; data?: SafeLocality; message?: string }>;
  deleteLocality: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Institute Actions
  fetchInstitutes: (params?: Partial<InstituteQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createInstitute: (input: CreateInstituteInput | FormData) => Promise<{ success: boolean; data?: SafeInstitute; message?: string }>;
  updateInstitute: (id: string, input: UpdateInstituteInput | FormData) => Promise<{ success: boolean; data?: SafeInstitute; message?: string }>;
  deleteInstitute: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Amenity Actions
  fetchAmenities: (params?: Partial<AmenityQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createAmenity: (input: CreateAmenityInput | FormData) => Promise<{ success: boolean; data?: SafeAmenity; message?: string }>;
  updateAmenity: (id: string, input: UpdateAmenityInput | FormData) => Promise<{ success: boolean; data?: SafeAmenity; message?: string }>;
  deleteAmenity: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Service Actions
  fetchServices: (params?: Partial<ServiceQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createService: (input: CreateServiceInput | FormData) => Promise<{ success: boolean; data?: SafeService; message?: string }>;
  updateService: (id: string, input: UpdateServiceInput | FormData) => Promise<{ success: boolean; data?: SafeService; message?: string }>;
  deleteService: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Occupancy Actions
  fetchOccupancies: (params?: Partial<OccupancyQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createOccupancy: (input: CreateOccupancyInput | FormData) => Promise<{ success: boolean; data?: SafeOccupancy; message?: string }>;
  updateOccupancy: (id: string, input: UpdateOccupancyInput | FormData) => Promise<{ success: boolean; data?: SafeOccupancy; message?: string }>;
  deleteOccupancy: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Room Actions
  fetchRooms: (params?: Partial<RoomQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createRoom: (input: CreateRoomInput | FormData) => Promise<{ success: boolean; data?: SafeRoom; message?: string }>;
  updateRoom: (id: string, input: UpdateRoomInput | FormData) => Promise<{ success: boolean; data?: SafeRoom; message?: string }>;
  deleteRoom: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Admin Rent Frequency Actions
  fetchRentFrequencies: (params?: Partial<RentFrequencyQueryParams>) => Promise<{ success: boolean; message?: string }>;
  createRentFrequency: (input: CreateRentFrequencyInput) => Promise<{ success: boolean; data?: SafeRentFrequency; message?: string }>;
  updateRentFrequency: (id: string, input: UpdateRentFrequencyInput) => Promise<{ success: boolean; data?: SafeRentFrequency; message?: string }>;
  deleteRentFrequency: (id: string) => Promise<{ success: boolean; message?: string }>;

  // Public Master Data Actions
  fetchPublicCities: (params?: Partial<PublicCityQueryParams>) => Promise<{ success: boolean; data?: PublicCity[]; message?: string }>;
  fetchPublicInstitutes: (params?: Partial<PublicInstituteQueryParams>) => Promise<{ success: boolean; data?: PublicInstitute[]; message?: string }>;
  fetchLatestInstitutes: (params?: Partial<PublicInstituteQueryParams>) => Promise<{ success: boolean; data?: PublicInstitute[]; message?: string }>;
  fetchPublicOccupancies: (params?: Partial<PublicOccupancyQueryParams>) => Promise<{ success: boolean; data?: SafeOccupancy[]; message?: string }>;
  fetchPublicLocalities: (params?: { search?: string; cityId?: string; limit?: number }) => Promise<{ success: boolean; data?: SafeLocality[]; message?: string }>;
  fetchPublicRooms: (params?: { search?: string; limit?: number }) => Promise<{ success: boolean; data?: SafeRoom[]; message?: string }>;
  fetchPublicAmenities: (params?: { search?: string; limit?: number }) => Promise<{ success: boolean; data?: SafeAmenity[]; message?: string }>;
}

export const useMasterStore = create<MasterState>((set) => {
  function makePublicListAction<TPublic, TQuery>(
    endpoint: string,
    itemsKey: keyof MasterState,
    loadingKey: keyof MasterState,
    errorKey: keyof MasterState,
    label: string
  ): (params?: Partial<TQuery>) => Promise<{ success: boolean; data?: TPublic[]; message?: string }> {
    return async (params: Partial<TQuery> = {}) => {
      set({ [loadingKey]: true, [errorKey]: null } as Partial<MasterState>);
      try {
        const res = await apiFetchJson<{ items: TPublic[] }>(
          `/api/${endpoint}${buildQueryString(params as Record<string, unknown>)}`
        );
        if (res.success && res.data) {
          set({
            [itemsKey]: res.data.items,
            [loadingKey]: false,
            [errorKey]: null,
          } as Partial<MasterState>);
          return { success: true, data: res.data.items };
        }
        const msg = res.message || `Failed to load ${label}.`;
        set({ [loadingKey]: false, [errorKey]: msg } as Partial<MasterState>);
        return { success: false, message: msg };
      } catch {
        const msg = `Unable to load ${label} right now.`;
        set({ [loadingKey]: false, [errorKey]: msg } as Partial<MasterState>);
        return { success: false, message: msg };
      }
    };
  }
  function makeListAction<TSafe, TQuery>(
    api: { list: (params?: Partial<TQuery>) => Promise<{ success: boolean; message?: string; data?: { items: TSafe[]; pagination: PaginationMeta } }> },
    itemsKey: keyof MasterState,
    paginationKey: keyof MasterState,
    loadingKey: keyof MasterState,
    errorKey: keyof MasterState
  ): (params?: Partial<TQuery>) => Promise<{ success: boolean; message?: string }> {
    return async (params: Partial<TQuery> = {}) => {
      set({ [loadingKey]: true, [errorKey]: null } as Partial<MasterState>);
      try {
        const res = await api.list(params);
        if (res.success && res.data) {
          set({
            [itemsKey]: res.data.items,
            [paginationKey]: res.data.pagination,
            [loadingKey]: false,
          } as Partial<MasterState>);
          return { success: true };
        }
        const msg = res.message || "Failed to load records.";
        set({ [loadingKey]: false, [errorKey]: msg } as Partial<MasterState>);
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to connect to server.";
        set({ [loadingKey]: false, [errorKey]: msg } as Partial<MasterState>);
        return { success: false, message: msg };
      }
    };
  }

  function makeCreateAction<TSafe extends { id: string }, TCreate>(
    api: ReturnType<typeof createMasterApi<TSafe, TCreate, unknown, unknown>>,
    itemsKey: keyof MasterState
  ) {
    return async (input: TCreate | FormData) => {
      set({ isMutating: true, error: null });
      try {
        const res = await api.create(input);
        if (res.success && res.data) {
          const created = res.data;
          set((state) => ({
            [itemsKey]: [created, ...(state[itemsKey] as unknown as TSafe[])],
            isMutating: false,
          }) as Partial<MasterState>);
          return { success: true, data: created };
        }
        const msg = res.message || "Failed to create record.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to create record right now.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      }
    };
  }

  function makeUpdateAction<TSafe extends { id: string }, TUpdate>(
    api: ReturnType<typeof createMasterApi<TSafe, unknown, TUpdate, unknown>>,
    itemsKey: keyof MasterState
  ) {
    return async (id: string, input: TUpdate | FormData) => {
      set({ isMutating: true, error: null });
      try {
        const res = await api.update(id, input);
        if (res.success && res.data) {
          const updated = res.data;
          set((state) => ({
            [itemsKey]: (state[itemsKey] as unknown as TSafe[]).map((item) =>
              item.id === id ? updated : item
            ),
            isMutating: false,
          }) as Partial<MasterState>);
          return { success: true, data: updated };
        }
        const msg = res.message || "Failed to update record.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to update record right now.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      }
    };
  }

  function makeDeleteAction<TSafe extends { id: string }>(
    api: ReturnType<typeof createMasterApi<TSafe, unknown, unknown, unknown>>,
    itemsKey: keyof MasterState
  ) {
    return async (id: string) => {
      set({ isMutating: true, error: null });
      try {
        const res = await api.remove(id);
        if (res.success) {
          set((state) => ({
            [itemsKey]: (state[itemsKey] as unknown as TSafe[]).filter(
              (item) => item.id !== id
            ),
            isMutating: false,
          }) as Partial<MasterState>);
          return { success: true };
        }
        const msg = res.message || "Failed to delete record.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      } catch {
        const msg = "Unable to delete record right now.";
        set({ isMutating: false, error: msg });
        return { success: false, message: msg };
      }
    };
  }

  return {
    cities: [],
    citiesPagination: null,
    isLoadingCities: false,
    citiesError: null,

    localities: [],
    localitiesPagination: null,
    isLoadingLocalities: false,
    localitiesError: null,

    institutes: [],
    institutesPagination: null,
    isLoadingInstitutes: false,
    institutesError: null,

    amenities: [],
    amenitiesPagination: null,
    isLoadingAmenities: false,
    amenitiesError: null,

    services: [],
    servicesPagination: null,
    isLoadingServices: false,
    servicesError: null,

    occupancies: [],
    occupanciesPagination: null,
    isLoadingOccupancies: false,
    occupanciesError: null,

    rooms: [],
    roomsPagination: null,
    isLoadingRooms: false,
    roomsError: null,

    rentFrequencies: [],
    rentFrequenciesPagination: null,
    isLoadingRentFrequencies: false,
    rentFrequenciesError: null,

    publicCities: [],
    isLoadingPublicCities: false,
    publicCitiesError: null,

    publicInstitutes: [],
    isLoadingPublicInstitutes: false,
    publicInstitutesError: null,

    latestInstitutes: [],
    isLoadingLatestInstitutes: false,
    latestInstitutesError: null,

    publicOccupancies: [],
    isLoadingPublicOccupancies: false,
    publicOccupanciesError: null,

    publicLocalities: [],
    isLoadingPublicLocalities: false,
    publicLocalitiesError: null,

    publicRooms: [],
    isLoadingPublicRooms: false,
    publicRoomsError: null,

    publicAmenities: [],
    isLoadingPublicAmenities: false,
    publicAmenitiesError: null,

    isMutating: false,
    error: null,

    // ============================================================================
    // Admin Master Data Actions
    // ============================================================================

    fetchCities: makeListAction<SafeCity, CityQueryParams>(cityApi, "cities", "citiesPagination", "isLoadingCities", "citiesError"),
    createCity: makeCreateAction<SafeCity, CreateCityInput>(cityApi as never, "cities"),
    updateCity: makeUpdateAction<SafeCity, UpdateCityInput>(cityApi as never, "cities"),
    deleteCity: makeDeleteAction<SafeCity>(cityApi as never, "cities"),

    fetchLocalities: makeListAction<SafeLocality, LocalityQueryParams>(localityApi, "localities", "localitiesPagination", "isLoadingLocalities", "localitiesError"),
    createLocality: makeCreateAction<SafeLocality, CreateLocalityInput>(localityApi as never, "localities"),
    updateLocality: makeUpdateAction<SafeLocality, UpdateLocalityInput>(localityApi as never, "localities"),
    deleteLocality: makeDeleteAction<SafeLocality>(localityApi as never, "localities"),

    fetchInstitutes: makeListAction<SafeInstitute, InstituteQueryParams>(instituteApi, "institutes", "institutesPagination", "isLoadingInstitutes", "institutesError"),
    createInstitute: makeCreateAction<SafeInstitute, CreateInstituteInput>(instituteApi as never, "institutes"),
    updateInstitute: makeUpdateAction<SafeInstitute, UpdateInstituteInput>(instituteApi as never, "institutes"),
    deleteInstitute: makeDeleteAction<SafeInstitute>(instituteApi as never, "institutes"),

    fetchAmenities: makeListAction<SafeAmenity, AmenityQueryParams>(amenityApi, "amenities", "amenitiesPagination", "isLoadingAmenities", "amenitiesError"),
    createAmenity: makeCreateAction<SafeAmenity, CreateAmenityInput>(amenityApi as never, "amenities"),
    updateAmenity: makeUpdateAction<SafeAmenity, UpdateAmenityInput>(amenityApi as never, "amenities"),
    deleteAmenity: makeDeleteAction<SafeAmenity>(amenityApi as never, "amenities"),

    fetchServices: makeListAction<SafeService, ServiceQueryParams>(serviceApi, "services", "servicesPagination", "isLoadingServices", "servicesError"),
    createService: makeCreateAction<SafeService, CreateServiceInput>(serviceApi as never, "services"),
    updateService: makeUpdateAction<SafeService, UpdateServiceInput>(serviceApi as never, "services"),
    deleteService: makeDeleteAction<SafeService>(serviceApi as never, "services"),

    fetchOccupancies: makeListAction<SafeOccupancy, OccupancyQueryParams>(occupancyApi, "occupancies", "occupanciesPagination", "isLoadingOccupancies", "occupanciesError"),
    createOccupancy: makeCreateAction<SafeOccupancy, CreateOccupancyInput>(occupancyApi as never, "occupancies"),
    updateOccupancy: makeUpdateAction<SafeOccupancy, UpdateOccupancyInput>(occupancyApi as never, "occupancies"),
    deleteOccupancy: makeDeleteAction<SafeOccupancy>(occupancyApi as never, "occupancies"),

    fetchRooms: makeListAction<SafeRoom, RoomQueryParams>(roomApi, "rooms", "roomsPagination", "isLoadingRooms", "roomsError"),
    createRoom: makeCreateAction<SafeRoom, CreateRoomInput>(roomApi as never, "rooms"),
    updateRoom: makeUpdateAction<SafeRoom, UpdateRoomInput>(roomApi as never, "rooms"),
    deleteRoom: makeDeleteAction<SafeRoom>(roomApi as never, "rooms"),

    fetchRentFrequencies: makeListAction<SafeRentFrequency, RentFrequencyQueryParams>(rentFrequencyApi, "rentFrequencies", "rentFrequenciesPagination", "isLoadingRentFrequencies", "rentFrequenciesError"),
    createRentFrequency: makeCreateAction<SafeRentFrequency, CreateRentFrequencyInput>(rentFrequencyApi as never, "rentFrequencies"),
    updateRentFrequency: makeUpdateAction<SafeRentFrequency, UpdateRentFrequencyInput>(rentFrequencyApi as never, "rentFrequencies"),
    deleteRentFrequency: makeDeleteAction<SafeRentFrequency>(rentFrequencyApi as never, "rentFrequencies"),

    // ============================================================================
    // Public Master Data Actions
    // ============================================================================

    fetchPublicCities: makePublicListAction<PublicCity, PublicCityQueryParams>("cities", "publicCities", "isLoadingPublicCities", "publicCitiesError", "public cities"),
    fetchPublicInstitutes: makePublicListAction<PublicInstitute, PublicInstituteQueryParams>("institutes", "publicInstitutes", "isLoadingPublicInstitutes", "publicInstitutesError", "public institutes"),
    // fetchLatestInstitutes: (params = { limit: 12 }) =>
    fetchLatestInstitutes:
      makePublicListAction<PublicInstitute, PublicInstituteQueryParams>(
        "institutes",
        "latestInstitutes",
        "isLoadingLatestInstitutes",
        "latestInstitutesError",
        "latest institutes"
        // )({ limit: 12, ...params }),
      ),
    fetchPublicOccupancies: makePublicListAction<SafeOccupancy, PublicOccupancyQueryParams>("occupancies", "publicOccupancies", "isLoadingPublicOccupancies", "publicOccupanciesError", "public occupancies"),
    fetchPublicLocalities: makePublicListAction<SafeLocality, { search?: string; cityId?: string; limit?: number }>("localities", "publicLocalities", "isLoadingPublicLocalities", "publicLocalitiesError", "public localities"),
    fetchPublicRooms: makePublicListAction<SafeRoom, { search?: string; limit?: number }>("rooms", "publicRooms", "isLoadingPublicRooms", "publicRoomsError", "public rooms"),
    fetchPublicAmenities: makePublicListAction<SafeAmenity, { search?: string; limit?: number }>("amenities", "publicAmenities", "isLoadingPublicAmenities", "publicAmenitiesError", "public amenities"),
  };
});
