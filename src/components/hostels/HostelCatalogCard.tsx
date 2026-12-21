import Image from "next/image";
import Link from "next/link";
import type { HostelItem } from "@/data/hostels";

export default function HostelCatalogCard({ hostel }: { hostel: HostelItem }) {
  return (
    <Link
      href={`/hostels/${hostel.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[12/7] w-full overflow-hidden bg-beige/40">
        <Image
          src={hostel.image}
          alt={hostel.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Gender Badge */}
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-black">
          {hostel.gender}
        </span>

        {/* Sold Out Badge */}
        {hostel.soldOut && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-black px-3 py-0.5 text-[11px] font-semibold text-yellow">
            Sold out &middot; join waitlist
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-1.5">
          <p className="text-xs text-[#6B6252]">{hostel.location}</p>
          <h4 className="font-unbounded text-base font-bold leading-snug text-black sm:text-lg">
            {hostel.name}
          </h4>
          <p className="line-clamp-1 text-xs text-[#6B6252]">{hostel.nearby}</p>

          {/* Amenity Chips */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {hostel.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-medium text-brown"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-3">
          <div>
            <span className="block text-[11px] font-medium text-brown/75">
              Starting at
            </span>
            <span className="font-unbounded text-base font-bold text-black sm:text-lg">
              {hostel.priceLabel}
            </span>
            <span className="block text-[10px] text-brown/70">per month</span>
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
