"use client";

import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import HostelCatalogCard from "../hostels/HostelCatalogCard";
import ScrollReveal from "../animation/ScrollReveal";
import { useHostelStore } from "@/store/useHostelStore";
import { useMasterStore } from "@/store/useMasterStore";
import type { SafeHostel } from "@/types/hostel.types";

type GenderFilter = "All" | "Girls" | "Boys";
type SortOption = "recommended" | "price-asc" | "price-desc";

export interface CityHostelsCatalogProps {
  citySlug: string;
  cityName: string;
  initialGender?: "girls" | "boys";
  initialLocalitySlug?: string;
  initialInstituteSlug?: string;
  placeName?: string;
  categoryLabel?: string;
}

function getHostelCitySlug(hostel: SafeHostel): string {
  const rawCity = hostel.location?.city;
  if (rawCity && typeof rawCity === "object" && "slug" in rawCity) {
    return rawCity.slug || "";
  }
  return "";
}

function getHostelCityId(hostel: SafeHostel): string {
  const rawCity = hostel.location?.city;
  if (rawCity && typeof rawCity === "object" && "id" in rawCity) {
    return rawCity.id;
  }
  return typeof rawCity === "string" ? rawCity : "";
}

function getHostelLocalityIds(hostel: SafeHostel): string[] {
  const rawLocality = hostel.location?.locality;
  if (Array.isArray(rawLocality)) {
    return rawLocality
      .map((loc) =>
        loc && typeof loc === "object" && "id" in loc
          ? loc.id
          : typeof loc === "string"
            ? loc
            : ""
      )
      .filter(Boolean);
  }
  if (rawLocality && typeof rawLocality === "object" && "id" in rawLocality) {
    return [rawLocality.id];
  }
  return typeof rawLocality === "string" ? [rawLocality] : [];
}

function getHostelInstituteSlugs(hostel: SafeHostel): string[] {
  return (hostel.institute || [])
    .map((entry) => {
      const inst = entry?.institute;
      return inst && typeof inst === "object" && "slug" in inst ? inst.slug : "";
    })
    .filter(Boolean);
}

function getHostelRoomIds(hostel: SafeHostel): string[] {
  return (hostel.room || [])
    .map((r) =>
      r && typeof r === "object" && "id" in r
        ? r.id
        : typeof r === "string"
          ? r
          : ""
    )
    .filter(Boolean);
}

function getHostelAmenityIds(hostel: SafeHostel): string[] {
  return (hostel.amenities || [])
    .map((a) =>
      a && typeof a === "object" && "id" in a
        ? a.id
        : typeof a === "string"
          ? a
          : ""
    )
    .filter(Boolean);
}

export default function CityHostelsCatalog({
  citySlug,
  cityName,
  initialGender,
  initialLocalitySlug,
  initialInstituteSlug,
  placeName,
  categoryLabel = "Hostels",
}: CityHostelsCatalogProps) {
  const {
    publicHostels,
    isLoadingPublicHostels,
    publicHostelsError,
    fetchPublicHostels,
  } = useHostelStore();

  const {
    publicCities,
    fetchPublicCities,
    publicInstitutes,
    fetchPublicInstitutes,
    publicLocalities,
    fetchPublicLocalities,
    publicRooms,
    fetchPublicRooms,
    publicAmenities,
    fetchPublicAmenities,
  } = useMasterStore();

  const defaultGender: GenderFilter =
    initialGender === "girls"
      ? "Girls"
      : initialGender === "boys"
        ? "Boys"
        : "All";

  const [gender, setGender] = useState<GenderFilter>(defaultGender);
  const [maxBudget, setMaxBudget] = useState<number | null>(null);
  const [selectedColleges, setSelectedColleges] = useState<string[]>(
    initialInstituteSlug ? [initialInstituteSlug] : []
  );
  const [selectedLocalities, setSelectedLocalities] = useState<string[]>([]);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (publicHostels.length === 0) {
      void fetchPublicHostels({ limit: 100 });
    }
    if (publicCities.length === 0) {
      void fetchPublicCities();
    }
    if (publicInstitutes.length === 0) {
      void fetchPublicInstitutes({ limit: 100 });
    }
    if (publicLocalities.length === 0) {
      void fetchPublicLocalities({ limit: 100 });
    }
    if (publicRooms.length === 0) {
      void fetchPublicRooms({ limit: 100 });
    }
    if (publicAmenities.length === 0) {
      void fetchPublicAmenities({ limit: 100 });
    }
  }, [
    publicHostels.length,
    fetchPublicHostels,
    publicCities.length,
    fetchPublicCities,
    publicInstitutes.length,
    fetchPublicInstitutes,
    publicLocalities.length,
    fetchPublicLocalities,
    publicRooms.length,
    fetchPublicRooms,
    publicAmenities.length,
    fetchPublicAmenities,
  ]);

  const currentCityObj = useMemo(
    () =>
      publicCities.find(
        (c) => c.slug.toLowerCase() === citySlug.toLowerCase()
      ) ?? null,
    [publicCities, citySlug]
  );

  const initialLocalityId = useMemo(() => {
    if (!initialLocalitySlug) return "";
    const found = publicLocalities.find(
      (l) => l.slug.toLowerCase() === initialLocalitySlug.toLowerCase()
    );
    return found?.id || "";
  }, [initialLocalitySlug, publicLocalities]);

  const effectiveSelectedLocalities = useMemo(() => {
    if (selectedLocalities.length > 0) return selectedLocalities;
    return initialLocalityId ? [initialLocalityId] : [];
  }, [selectedLocalities, initialLocalityId]);

  function toggleArrayFilter(
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) {
    setter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  }

  function clearAllFilters() {
    setGender(defaultGender);
    setMaxBudget(null);
    setSelectedColleges(initialInstituteSlug ? [initialInstituteSlug] : []);
    setSelectedLocalities([]);
    setSelectedRoomTypes([]);
    setSelectedAmenities([]);
  }

  const cityColleges = useMemo(() => {
    return publicInstitutes
      .filter((inst) => {
        if (!currentCityObj) return true;
        const instCityId =
          inst.city && typeof inst.city === "object" && "id" in inst.city
            ? inst.city.id
            : String(inst.city);
        return instCityId === currentCityObj.id;
      })
      .map((inst) => ({ slug: inst.slug, name: inst.name }));
  }, [publicInstitutes, currentCityObj]);

  const localityOptions = useMemo(() => {
    return publicLocalities
      .filter((loc) => {
        if (!currentCityObj) return true;
        const locCityId =
          loc.city && typeof loc.city === "object" && "id" in loc.city
            ? loc.city.id
            : String(loc.city);
        return locCityId === currentCityObj.id;
      })
      .map((loc) => ({ id: loc.id, name: loc.name }));
  }, [publicLocalities, currentCityObj]);

  const roomTypeOptions = useMemo(
    () => publicRooms.map((r) => ({ id: r.id, name: r.name })),
    [publicRooms]
  );

  const amenityOptions = useMemo(
    () => publicAmenities.map((a) => ({ id: a.id, name: a.name })),
    [publicAmenities]
  );

  const filteredHostels = useMemo(() => {
    const targetCitySlug = citySlug.toLowerCase();
    const filtered = publicHostels.filter((item) => {
      const itemCitySlug = getHostelCitySlug(item).toLowerCase();
      const itemCityId = getHostelCityId(item);
      const matchesCity =
        itemCitySlug === targetCitySlug ||
        (currentCityObj ? itemCityId === currentCityObj.id : false);
      if (!matchesCity) {
        return false;
      }

      if (gender !== "All") {
        if (item.tenantType !== gender.toLowerCase()) {
          return false;
        }
      }

      if (maxBudget !== null && (item.rent?.amount ?? 0) > maxBudget) {
        return false;
      }

      if (selectedColleges.length > 0) {
        const itemSlugs = getHostelInstituteSlugs(item);
        if (!selectedColleges.some((slug) => itemSlugs.includes(slug))) {
          return false;
        }
      }

      if (effectiveSelectedLocalities.length > 0) {
        const itemLocalities = getHostelLocalityIds(item);
        if (
          !effectiveSelectedLocalities.some((id) => itemLocalities.includes(id))
        ) {
          return false;
        }
      }

      if (selectedRoomTypes.length > 0) {
        const itemRooms = getHostelRoomIds(item);
        if (!selectedRoomTypes.some((id) => itemRooms.includes(id))) {
          return false;
        }
      }

      if (selectedAmenities.length > 0) {
        const itemAmenities = getHostelAmenityIds(item);
        if (!selectedAmenities.every((id) => itemAmenities.includes(id))) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort(
        (a, b) => (a.rent?.amount ?? 0) - (b.rent?.amount ?? 0)
      );
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort(
        (a, b) => (b.rent?.amount ?? 0) - (a.rent?.amount ?? 0)
      );
    }
    return filtered;
  }, [
    publicHostels,
    citySlug,
    currentCityObj,
    gender,
    maxBudget,
    selectedColleges,
    effectiveSelectedLocalities,
    selectedRoomTypes,
    selectedAmenities,
    sortBy,
  ]);

  const filterPanelProps = {
    gender,
    setGender,
    maxBudget,
    setMaxBudget,
    cityName,
    cityColleges,
    selectedColleges,
    onToggleCollege: (v: string) => toggleArrayFilter(v, setSelectedColleges),
    localityOptions,
    selectedLocalities: effectiveSelectedLocalities,
    onToggleLocality: (v: string) =>
      toggleArrayFilter(v, setSelectedLocalities),
    roomTypeOptions,
    selectedRoomTypes,
    onToggleRoomType: (v: string) => toggleArrayFilter(v, setSelectedRoomTypes),
    amenityOptions,
    selectedAmenities,
    onToggleAmenity: (v: string) => toggleArrayFilter(v, setSelectedAmenities),
    onClearAll: clearAllFilters,
  };

  const locationDisplay = placeName ? `${placeName}, ${cityName}` : cityName;

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Hostels", href: "/hostel-listing" },
            ...(placeName
              ? [
                {
                  label: cityName,
                  href: `/hostel-listing/${encodeURIComponent(citySlug)}`,
                },
                { label: placeName },
              ]
              : [{ label: cityName }]),
          ]}
        />

        {/* Page Header */}
        <ScrollReveal stagger={0.08} delay={0.2} className="space-y-4">
          <Eyebrow text={`${categoryLabel} in ${locationDisplay}`} />
          <Heading
            firstText={`${categoryLabel} in`}
            secondText={`${locationDisplay}.`}
            className="max-w-4xl"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />
          <Description
            text={`Explore verified ${categoryLabel.toLowerCase()} in ${locationDisplay}. Every Hive comes furnished, with meals, Wi-Fi and laundry in the rent.`}
            className="max-w-2xl"
          />
        </ScrollReveal>

        {/* Main 2-Column Catalog */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <CityFilterSidebar {...filterPanelProps} />
          </aside>

          {/* Right Results */}
          <div className="lg:col-span-9">
            {/* Results Toolbar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <p className="font-unbounded text-sm font-bold text-black sm:text-base">
                  {filteredHostels.length}{" "}
                  {filteredHostels.length === 1 ? "hostel" : "hostels"}
                </p>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-beige bg-white px-4 py-1.5 text-xs font-semibold text-black lg:hidden"
                >
                  Filters
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="city-hostels-sort"
                  className="text-xs text-brown/80"
                >
                  Sort:
                </label>
                <select
                  id="city-hostels-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-beige bg-white px-4 py-1.5 text-xs font-semibold text-black outline-none focus:border-black"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Mobile Filters Drawer */}
            {mobileFiltersOpen && (
              <div className="mt-4 lg:hidden">
                <CityFilterSidebar {...filterPanelProps} />
              </div>
            )}

            {/* Hostel Cards Grid */}
            {isLoadingPublicHostels && publicHostels.length === 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white"
                  >
                    <div className="aspect-[12/7] w-full bg-beige/60" />
                    <div className="space-y-2.5 p-5">
                      <div className="h-3.5 w-28 rounded bg-beige/60" />
                      <div className="h-5 w-44 rounded bg-beige/60" />
                      <div className="h-3.5 w-36 rounded bg-beige/60" />
                    </div>
                  </div>
                ))}
              </div>
            ) : publicHostelsError && publicHostels.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-beige bg-white p-10 text-center">
                <p className="font-unbounded text-base font-bold text-black">
                  Unable to load hostels
                </p>
                <p className="mt-1 text-xs text-brown">{publicHostelsError}</p>
              </div>
            ) : filteredHostels.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredHostels.map((hostel, index) => (
                  <ScrollReveal
                    key={hostel.id}
                    delay={(index % 3) * 0.06}
                    duration={0.55}
                    className="grid"
                  >
                    <HostelCatalogCard hostel={hostel} />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-beige bg-white p-10 text-center">
                <p className="font-unbounded text-base font-bold text-black">
                  No hostels match these filters
                </p>
                <p className="mt-1 text-xs text-brown">
                  Try clearing a filter or raising your max monthly budget.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 cursor-pointer rounded-full bg-black px-5 py-2 text-xs font-semibold text-yellow"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CityFilterSidebarProps {
  gender: GenderFilter;
  setGender: (value: GenderFilter) => void;
  maxBudget: number | null;
  setMaxBudget: (value: number | null) => void;
  cityName: string;
  cityColleges: { slug: string; name: string }[];
  selectedColleges: string[];
  onToggleCollege: (value: string) => void;
  localityOptions: { id: string; name: string }[];
  selectedLocalities: string[];
  onToggleLocality: (value: string) => void;
  roomTypeOptions: { id: string; name: string }[];
  selectedRoomTypes: string[];
  onToggleRoomType: (value: string) => void;
  amenityOptions: { id: string; name: string }[];
  selectedAmenities: string[];
  onToggleAmenity: (value: string) => void;
  onClearAll: () => void;
}

function CityFilterSidebar({
  gender,
  setGender,
  maxBudget,
  setMaxBudget,
  cityName,
  cityColleges,
  selectedColleges,
  onToggleCollege,
  localityOptions,
  selectedLocalities,
  onToggleLocality,
  roomTypeOptions,
  selectedRoomTypes,
  onToggleRoomType,
  amenityOptions,
  selectedAmenities,
  onToggleAmenity,
  onClearAll,
}: CityFilterSidebarProps) {
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const visibleAmenities = showAllAmenities
    ? amenityOptions
    : amenityOptions.slice(0, 5);

  return (
    <div className="space-y-6 rounded-3xl border border-beige bg-white p-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-beige/70 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-brown/80">
          Refine &amp; Filter
        </span>
        <button
          type="button"
          onClick={onClearAll}
          className="cursor-pointer text-xs font-medium text-[#8A5A00] hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Gender */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          {(["All", "Girls", "Boys"] as GenderFilter[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setGender(option)}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${gender === option
                  ? "bg-black text-white"
                  : "border border-beige bg-ivory text-brown hover:text-black"
                }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-2 border-t border-beige/70 pt-4">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brown/80">
          <span>Budget</span>
          <span className="flex items-center gap-2 text-black">
            {maxBudget === null ? (
              <span className="text-brown/70">Any</span>
            ) : (
              <>
                <span>Max ₹{maxBudget.toLocaleString("en-IN")} / mo</span>
                <button
                  type="button"
                  onClick={() => setMaxBudget(null)}
                  className="cursor-pointer text-[10px] font-semibold text-brown underline hover:text-black"
                >
                  Clear
                </button>
              </>
            )}
          </span>
        </div>
        <input
          type="range"
          min={14000}
          max={55000}
          step={500}
          value={maxBudget ?? 55000}
          onChange={(e) => setMaxBudget(Number(e.target.value))}
          className={`w-full cursor-pointer accent-yellow ${maxBudget === null ? "opacity-55" : ""
            }`}
        />
        <div className="flex justify-between text-[10px] text-brown/75">
          <span>₹14k</span>
          <span>₹55k+</span>
        </div>
      </div>

      {/* Nearby College */}
      {cityColleges.length > 0 && (
        <div className="space-y-3 border-t border-beige/70 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
            Colleges in {cityName}
          </p>
          <div className="space-y-1.5">
            {cityColleges.map((college) => (
              <label
                key={college.slug}
                className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
              >
                <input
                  type="checkbox"
                  checked={selectedColleges.includes(college.slug)}
                  onChange={() => onToggleCollege(college.slug)}
                  className="h-3.5 w-3.5 accent-black"
                />
                <span>{college.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Locality */}
      {localityOptions.length > 0 && (
        <div className="space-y-2 border-t border-beige/70 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
            Locality
          </p>
          {localityOptions.map((locality) => (
            <label
              key={locality.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
            >
              <input
                type="checkbox"
                checked={selectedLocalities.includes(locality.id)}
                onChange={() => onToggleLocality(locality.id)}
                className="h-3.5 w-3.5 accent-black"
              />
              <span>{locality.name}</span>
            </label>
          ))}
        </div>
      )}

      {/* Room Type */}
      {roomTypeOptions.length > 0 && (
        <div className="space-y-2 border-t border-beige/70 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
            Room Type
          </p>
          {roomTypeOptions.map((room) => (
            <label
              key={room.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
            >
              <input
                type="checkbox"
                checked={selectedRoomTypes.includes(room.id)}
                onChange={() => onToggleRoomType(room.id)}
                className="h-3.5 w-3.5 accent-black"
              />
              <span>{room.name}</span>
            </label>
          ))}
        </div>
      )}

      {/* Amenities */}
      {amenityOptions.length > 0 && (
        <div className="space-y-2 border-t border-beige/70 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
            Amenities
          </p>
          {visibleAmenities.map((amenity) => (
            <label
              key={amenity.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity.id)}
                onChange={() => onToggleAmenity(amenity.id)}
                className="h-3.5 w-3.5 accent-black"
              />
              <span>{amenity.name}</span>
            </label>
          ))}
          {amenityOptions.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllAmenities((prev) => !prev)}
              className="cursor-pointer pt-1 text-xs font-medium text-[#8A5A00] hover:underline"
            >
              {showAllAmenities ? "Show fewer amenities" : "Show all amenities"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
