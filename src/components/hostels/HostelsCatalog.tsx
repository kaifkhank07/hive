"use client";

import { useMemo, useState } from "react";
import {
  allHostels,
  citySummary,
  type CityName,
} from "@/data/hostels";
import Breadcrumb from "../utils/Breadcrumb";
import Description from "../utils/Description";
import Eyebrow from "../utils/Eyebrow";
import Heading from "../utils/Heading";
import HostelCatalogCard from "./HostelCatalogCard";

type GenderFilter = "All" | "Girls" | "Boys";
type SortOption = "recommended" | "price-asc" | "price-desc";

const collegeGroups = [
  {
    city: "Mumbai",
    items: [
      "Mithibai College",
      "NMIMS",
      "UPG College",
      "NM College",
      "St. Xavier's",
      "Jai Hind",
      "HR College",
      "KC College",
    ],
  },
  {
    city: "Ahmedabad",
    items: ["GLS University", "Nirma University"],
  },
  {
    city: "Noida",
    items: ["Amity University"],
  },
];

const localityOptions = [
  "Vile Parle West",
  "Marine Lines",
  "Bandra",
  "Navrangpura",
  "Sector 125",
];

const roomTypeOptions = [
  "Single",
  "Double sharing",
  "Triple sharing",
  "Four sharing",
];

const amenityOptions = [
  "Meals included",
  "High-speed Wi-Fi",
  "Gym",
  "Laundry",
  "AC",
  "24/7 Security",
  "Housekeeping",
  "Study lounge",
];

export default function HostelsCatalog() {
  const [selectedCity, setSelectedCity] = useState<"All cities" | CityName>(
    "All cities"
  );
  const [gender, setGender] = useState<GenderFilter>("All");
  const [includeSoldOut, setIncludeSoldOut] = useState(true);
  const [maxBudget, setMaxBudget] = useState(55000);
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);
  const [selectedLocalities, setSelectedLocalities] = useState<string[]>([]);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
    setSelectedCity("All cities");
    setGender("All");
    setIncludeSoldOut(true);
    setMaxBudget(55000);
    setSelectedColleges([]);
    setSelectedLocalities([]);
    setSelectedRoomTypes([]);
    setSelectedAmenities([]);
  }

  const filteredHostels = useMemo(() => {
    const filtered = allHostels.filter((item) => {
      if (selectedCity !== "All cities" && item.city !== selectedCity) {
        return false;
      }
      if (gender !== "All" && item.gender !== gender) {
        return false;
      }
      if (!includeSoldOut && item.soldOut) {
        return false;
      }
      if (item.price > maxBudget) {
        return false;
      }
      if (
        selectedColleges.length > 0 &&
        !selectedColleges.some((college) => item.colleges.includes(college))
      ) {
        return false;
      }
      if (
        selectedLocalities.length > 0 &&
        !selectedLocalities.includes(item.locality)
      ) {
        return false;
      }
      if (
        selectedRoomTypes.length > 0 &&
        !selectedRoomTypes.some((room) => item.roomTypes.includes(room))
      ) {
        return false;
      }
      if (
        selectedAmenities.length > 0 &&
        !selectedAmenities.every((amenity) => item.amenities.includes(amenity))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [
    selectedCity,
    gender,
    includeSoldOut,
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
    includeSoldOut,
    setIncludeSoldOut,
    maxBudget,
    setMaxBudget,
    selectedColleges,
    onToggleCollege: (v: string) => toggleArrayFilter(v, setSelectedColleges),
    selectedLocalities,
    onToggleLocality: (v: string) =>
      toggleArrayFilter(v, setSelectedLocalities),
    selectedRoomTypes,
    onToggleRoomType: (v: string) => toggleArrayFilter(v, setSelectedRoomTypes),
    selectedAmenities,
    onToggleAmenity: (v: string) => toggleArrayFilter(v, setSelectedAmenities),
    onClearAll: clearAllFilters,
  };

  return (
    <section className="w-full py-6 sm:py-8 lg:py-12">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Hostels" },
          ]}
        />

        {/* Page Header */}
        <div className="space-y-4">
          <Eyebrow text="All Hostels" />
          <Heading
            firstText="18 hostels. One you'll call"
            secondText="home."
            className="max-w-4xl"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-3.5 py-0.5 text-black sm:rounded-2xl"
          />
          <Description
            text="Pick a city, filter by college, budget, room type and amenities. Every Hive comes furnished, with meals, Wi-Fi and laundry in the rent."
            className="max-w-2xl"
          />

          {/* City Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {citySummary.map((item) => {
              const isActive = selectedCity === item.city;
              return (
                <button
                  key={item.city}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => !item.disabled && setSelectedCity(item.city)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${isActive
                    ? "border-black bg-black text-white"
                    : item.disabled
                      ? "cursor-not-allowed border-beige bg-white/60 text-brown/60"
                      : "cursor-pointer border-black/30 bg-white text-black hover:border-black"
                    }`}
                >
                  <span>{item.city}</span>
                  <span
                    className={`text-[11px] ${isActive ? "text-yellow" : "text-brown/70"
                      }`}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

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
                  {filteredHostels.length} hostels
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
                  className="cursor-pointer rounded-full border border-beige bg-white px-4 py-1.5 text-xs font-medium text-black outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Mobile Filter Panel */}
            {mobileFiltersOpen && (
              <div className="mt-4 lg:hidden">
                <FilterSidebar {...filterPanelProps} />
              </div>
            )}

            {/* Hostels Grid */}
            {filteredHostels.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {filteredHostels.map((hostel) => (
                  <HostelCatalogCard key={hostel.id} hostel={hostel} />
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
  includeSoldOut: boolean;
  setIncludeSoldOut: (value: boolean) => void;
  maxBudget: number;
  setMaxBudget: (value: number) => void;
  selectedColleges: string[];
  onToggleCollege: (value: string) => void;
  selectedLocalities: string[];
  onToggleLocality: (value: string) => void;
  selectedRoomTypes: string[];
  onToggleRoomType: (value: string) => void;
  selectedAmenities: string[];
  onToggleAmenity: (value: string) => void;
  onClearAll: () => void;
}

function FilterSidebar({
  gender,
  setGender,
  includeSoldOut,
  setIncludeSoldOut,
  maxBudget,
  setMaxBudget,
  selectedColleges,
  onToggleCollege,
  selectedLocalities,
  onToggleLocality,
  selectedRoomTypes,
  onToggleRoomType,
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

        <label className="flex cursor-pointer items-center gap-2 text-xs text-brown">
          <input
            type="checkbox"
            checked={includeSoldOut}
            onChange={(e) => setIncludeSoldOut(e.target.checked)}
            className="h-3.5 w-3.5 accent-black"
          />
          <span>Include sold out</span>
        </label>
      </div>

      {/* Budget */}
      <div className="space-y-2 border-t border-beige/70 pt-4">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brown/80">
          <span>Budget</span>
          <span className="text-black">
            Max ₹{maxBudget.toLocaleString("en-IN")} / mo
          </span>
        </div>
        <input
          type="range"
          min={14000}
          max={55000}
          step={500}
          value={maxBudget}
          onChange={(e) => setMaxBudget(Number(e.target.value))}
          className="w-full cursor-pointer accent-yellow"
        />
        <div className="flex justify-between text-[10px] text-brown/75">
          <span>₹14k</span>
          <span>₹55k+</span>
        </div>
      </div>

      {/* Nearby College */}
      <div className="space-y-3 border-t border-beige/70 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
          Nearby College
        </p>
        {collegeGroups.map((group) => (
          <div key={group.city} className="space-y-1.5">
            <p className="text-[11px] font-semibold text-black">{group.city}</p>
            {group.items.map((college) => (
              <label
                key={college}
                className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
              >
                <input
                  type="checkbox"
                  checked={selectedColleges.includes(college)}
                  onChange={() => onToggleCollege(college)}
                  className="h-3.5 w-3.5 accent-black"
                />
                <span>{college}</span>
              </label>
            ))}
          </div>
        ))}
      </div>

      {/* Locality */}
      <div className="space-y-2 border-t border-beige/70 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
          Locality
        </p>
        {localityOptions.map((locality) => (
          <label
            key={locality}
            className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
          >
            <input
              type="checkbox"
              checked={selectedLocalities.includes(locality)}
              onChange={() => onToggleLocality(locality)}
              className="h-3.5 w-3.5 accent-black"
            />
            <span>{locality}</span>
          </label>
        ))}
      </div>

      {/* Room Type */}
      <div className="space-y-2 border-t border-beige/70 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
          Room Type
        </p>
        {roomTypeOptions.map((room) => (
          <label
            key={room}
            className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
          >
            <input
              type="checkbox"
              checked={selectedRoomTypes.includes(room)}
              onChange={() => onToggleRoomType(room)}
              className="h-3.5 w-3.5 accent-black"
            />
            <span>{room}</span>
          </label>
        ))}
      </div>

      {/* Amenities */}
      <div className="space-y-2 border-t border-beige/70 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brown/80">
          Amenities
        </p>
        {visibleAmenities.map((amenity) => (
          <label
            key={amenity}
            className="flex cursor-pointer items-center gap-2 text-xs text-brown hover:text-black"
          >
            <input
              type="checkbox"
              checked={selectedAmenities.includes(amenity)}
              onChange={() => onToggleAmenity(amenity)}
              className="h-3.5 w-3.5 accent-black"
            />
            <span>{amenity}</span>
          </label>
        ))}
        <button
          type="button"
          onClick={() => setShowAllAmenities((prev) => !prev)}
          className="cursor-pointer pt-1 text-xs font-medium text-[#8A5A00] hover:underline"
        >
          {showAllAmenities ? "Show fewer amenities" : "Show all amenities"}
        </button>
      </div>
    </div>
  );
}
