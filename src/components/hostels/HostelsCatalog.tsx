"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import HostelCatalogCard from "./HostelCatalogCard";
import { useHostelStore } from "@/store/useHostelStore";
import { useMasterStore } from "@/store/useMasterStore";
import type { SafeHostel } from "@/types/hostel.types";
import ScrollReveal from "../animation/ScrollReveal";

type GenderFilter = "All" | "Girls" | "Boys";
type SortOption = "recommended" | "price-asc" | "price-desc";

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

export default function HostelsCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const cityParam = searchParams.get("city")?.trim() || "all";
  const instituteParam = searchParams.get("institute")?.trim() || "";
  const searchKey = `${cityParam}|${instituteParam}`;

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

  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  const [selectedCity, setSelectedCity] = useState<string>(cityParam);
  const [gender, setGender] = useState<GenderFilter>("All");
  const [maxBudget, setMaxBudget] = useState<number | null>(null);
  const [selectedColleges, setSelectedColleges] = useState<string[]>(
    instituteParam ? [instituteParam] : []
  );

  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    setSelectedCity(cityParam);
    setSelectedColleges(instituteParam ? [instituteParam] : []);
  }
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
    setSelectedCity("all");
    setGender("All");
    setMaxBudget(null);
    setSelectedColleges([]);
    setSelectedLocalities([]);
    setSelectedRoomTypes([]);
    setSelectedAmenities([]);
    if (searchParams.toString()) {
      router.replace(pathname, { scroll: false });
    }
  }

  const selectedCityObj = useMemo(
    () => publicCities.find((c) => c.slug === selectedCity) ?? null,
    [publicCities, selectedCity]
  );

  const collegeGroups = useMemo(() => {
    const groupsMap = new Map<
      string,
      { city: string; items: { slug: string; name: string }[] }
    >();

    for (const inst of publicInstitutes) {
      const cityObj =
        inst.city && typeof inst.city === "object" && "city" in inst.city
          ? inst.city
          : null;
      if (
        selectedCityObj &&
        cityObj &&
        cityObj.id !== selectedCityObj.id
      ) {
        continue;
      }
      const cityName = cityObj?.city || "Other";
      const existing = groupsMap.get(cityName);
      if (existing) {
        existing.items.push({ slug: inst.slug, name: inst.name });
      } else {
        groupsMap.set(cityName, {
          city: cityName,
          items: [{ slug: inst.slug, name: inst.name }],
        });
      }
    }

    return Array.from(groupsMap.values());
  }, [publicInstitutes, selectedCityObj]);

  const localityOptions = useMemo(() => {
    return publicLocalities
      .filter((loc) => {
        if (!selectedCityObj) return true;
        const locCityId =
          loc.city && typeof loc.city === "object" && "id" in loc.city
            ? loc.city.id
            : String(loc.city);
        return locCityId === selectedCityObj.id;
      })
      .map((loc) => ({ id: loc.id, name: loc.name }));
  }, [publicLocalities, selectedCityObj]);

  const roomTypeOptions = useMemo(
    () => publicRooms.map((r) => ({ id: r.id, name: r.name })),
    [publicRooms]
  );

  const amenityOptions = useMemo(
    () => publicAmenities.map((a) => ({ id: a.id, name: a.name })),
    [publicAmenities]
  );

  const filteredHostels = useMemo(() => {
    const filtered = publicHostels.filter((item) => {
      if (selectedCity !== "all") {
        const citySlug = getHostelCitySlug(item);
        const cityId = getHostelCityId(item);
        const matchesSlug = citySlug === selectedCity;
        const matchesId = selectedCityObj ? cityId === selectedCityObj.id : false;
        if (!matchesSlug && !matchesId) {
          return false;
        }
      }

      if (gender !== "All") {
        const targetType = gender.toLowerCase();
        if (item.tenantType !== targetType) {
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

      if (selectedLocalities.length > 0) {
        const itemLocalities = getHostelLocalityIds(item);
        if (!selectedLocalities.some((id) => itemLocalities.includes(id))) {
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
    selectedCity,
    selectedCityObj,
    gender,
    maxBudget,
    selectedColleges,
    selectedLocalities,
    selectedRoomTypes,
    selectedAmenities,
    sortBy,
  ]);

  const filterPanelProps = {
    gender,
    setGender,
    maxBudget,
    setMaxBudget,
    collegeGroups,
    selectedColleges,
    onToggleCollege: (v: string) => toggleArrayFilter(v, setSelectedColleges),
    localityOptions,
    selectedLocalities,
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

  const totalHostelsCount = publicHostels.length;

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Hostels" }]}
        />

        {/* Page Header */}
        <ScrollReveal stagger={0.08} delay={0.2} className="space-y-4">
          <Eyebrow text="All Hostels" />

          <Heading
            firstText={
              totalHostelsCount > 0
                ? `${totalHostelsCount} ${totalHostelsCount === 1 ? "hostel" : "hostels"}. One you'll call`
                : "Find a Hive you'll call"
            }
            secondText="home."
            className="max-w-3xl"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />

          <Description
            text="Pick a city, filter by college, budget, room type and amenities. Every Hive comes furnished, with meals, Wi-Fi and laundry in the rent."
            className="max-w-xl"
          />

          {/* City Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSelectedCity("all")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${selectedCity === "all"
                ? "border-black bg-black text-white"
                : "border-black/30 bg-white text-black hover:border-black"
                }`}
            >
              <span>All cities</span>
              <span
                className={`text-[11px] ${selectedCity === "all" ? "text-yellow" : "text-brown/70"
                  }`}
              >
                {totalHostelsCount}
              </span>
            </button>

            {publicCities.map((item) => {
              const isActive = selectedCity === item.slug;
              const isDisabled = item.hostelCount === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => !isDisabled && setSelectedCity(item.slug)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${isActive
                    ? "border-black bg-black text-white"
                    : isDisabled
                      ? "cursor-not-allowed border-beige bg-white/60 text-brown/60"
                      : "cursor-pointer border-black/30 bg-white text-black hover:border-black"
                    }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`text-[11px] ${isActive ? "text-yellow" : "text-brown/70"
                      }`}
                  >
                    {item.hostelCount > 0 ? item.hostelCount : "Soon"}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Main 2-Column Catalog */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <FilterSidebar {...filterPanelProps} />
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
                  htmlFor="hostels-sort"
                  className="text-xs text-brown/80"
                >
                  Sort:
                </label>
                <select
                  id="hostels-sort"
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
                <FilterSidebar {...filterPanelProps} />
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

interface FilterSidebarProps {
  gender: GenderFilter;
  setGender: (value: GenderFilter) => void;
  maxBudget: number | null;
  setMaxBudget: (value: number | null) => void;
  collegeGroups: { city: string; items: { slug: string; name: string }[] }[];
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

function FilterSidebar({
  gender,
  setGender,
  maxBudget,
  setMaxBudget,
  collegeGroups,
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
}: FilterSidebarProps) {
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
      {collegeGroups.length > 0 && (
        <div className="space-y-3 border-t border-beige/70 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
            Nearby College
          </p>
          {collegeGroups.map((group) => (
            <div key={group.city} className="space-y-1.5">
              <p className="text-[11px] font-semibold text-black">
                {group.city}
              </p>
              {group.items.map((college) => (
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
          ))}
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
