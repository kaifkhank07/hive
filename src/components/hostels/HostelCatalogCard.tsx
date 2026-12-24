import Image from "next/image";
import Link from "next/link";
import type { SafeHostel, TenantType } from "@/types/hostel.types";

function formatTenantLabel(tenantType: TenantType): string {
  if (tenantType === "girls") return "Girls";
  if (tenantType === "boys") return "Boys";
  return "Co-Ed";
}

function getLocationText(hostel: SafeHostel): string {
  const rawCity = hostel.location?.city;
  const cityName =
    rawCity && typeof rawCity === "object" && "city" in rawCity
      ? rawCity.city
      : "";

  const rawLocality = hostel.location?.locality;
  const localityNames = Array.isArray(rawLocality)
    ? rawLocality
        .map((loc) =>
          loc && typeof loc === "object" && "name" in loc ? loc.name : ""
        )
        .filter(Boolean)
    : rawLocality && typeof rawLocality === "object" && "name" in rawLocality
      ? [rawLocality.name]
      : [];

  return (
    [...localityNames, cityName].filter(Boolean).join(", ") ||
    hostel.location?.address ||
    ""
  );
}

function getNearbyText(hostel: SafeHostel): string {
  const instituteNames = (hostel.institute || [])
    .map((entry) => {
      const inst = entry?.institute;
      return inst && typeof inst === "object" && "name" in inst ? inst.name : "";
    })
    .filter(Boolean);

  if (instituteNames.length > 0) {
    return `Near ${instituteNames.join(", ")}`;
  }

  return hostel.subtitle || "";
}

export default function HostelCatalogCard({ hostel }: { hostel: SafeHostel }) {
  const imageUrl = hostel.frontImage?.url || "";
  const locationText = getLocationText(hostel);
  const nearbyText = getNearbyText(hostel);
  const amenityNames = (hostel.amenities || [])
    .map((a) => (a && typeof a === "object" && "name" in a ? a.name : ""))
    .filter(Boolean);
  const priceLabel = `₹${(hostel.rent?.amount ?? 0).toLocaleString("en-IN")}`;
  const frequencyName =
    hostel.rent?.frequency &&
    typeof hostel.rent.frequency === "object" &&
    "name" in hostel.rent.frequency
      ? `per ${hostel.rent.frequency.name.toLowerCase()}`
      : "per month";

  return (
    <Link
      href={`/hostel-detail/${encodeURIComponent(hostel.slug)}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden bg-beige/40">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={hostel.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : null}

        {/* Gender Badge */}
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-black">
          {formatTenantLabel(hostel.tenantType)}
        </span>

        {/* Sold Out Badge (hidden)
        {hostel.soldOut && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-black px-3 py-0.5 text-[11px] font-semibold text-yellow">
            Sold out &middot; join waitlist
          </span>
        )}
        */}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-1.5">
          {locationText && (
            <p className="text-xs text-[#6B6252]">{locationText}</p>
          )}
          <h4 className="font-unbounded text-base font-bold leading-snug text-black sm:text-lg">
            {hostel.title}
          </h4>
          {nearbyText && (
            <p className="line-clamp-1 text-xs text-[#6B6252]">{nearbyText}</p>
          )}

          {/* Amenity Chips */}
          {amenityNames.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {amenityNames.slice(0, 3).map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-medium text-brown"
                >
                  {amenity}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-3">
          <div>
            <span className="block text-[11px] font-medium text-brown/75">
              Starting at
            </span>
            <span className="font-unbounded text-base font-bold text-black sm:text-lg">
              {priceLabel}
            </span>
            <span className="block text-[10px] text-brown/70">
              {frequencyName}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-yellow text-sm font-bold text-black transition-transform duration-200 group-hover:scale-105"
          >
            &#8599;
          </span>
        </div>
      </div>
    </Link>
  );
}
