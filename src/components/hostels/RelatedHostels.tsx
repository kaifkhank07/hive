import Link from "next/link";
import { allHostels, type HostelItem } from "@/data/hostels";
import Heading from "../utils/Heading";
import HostelCatalogCard from "./HostelCatalogCard";

export default function RelatedHostels({
  currentHostel,
}: {
  currentHostel: HostelItem;
}) {
  const sameCityHostels = allHostels.filter(
    (item) => item.city === currentHostel.city && item.id !== currentHostel.id
  );

  const hasSameCity = sameCityHostels.length > 0;
  const relatedHostels = (
    hasSameCity
      ? sameCityHostels
      : allHostels.filter((item) => item.id !== currentHostel.id)
  ).slice(0, 3);

  return (
    <section className="w-full px-4 py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 rounded-[32px] bg-cream px-6 py-10 sm:space-y-8 sm:px-8 sm:py-12 lg:space-y-10 lg:px-16 lg:py-16">
        {/* Header Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            firstText={hasSameCity ? "More in" : "More Hive"}
            secondText={hasSameCity ? currentHostel.city : "hostels"}
          />

          <Link
            href="/hostels"
            className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-yellow transition-colors hover:bg-brown sm:text-sm"
          >
            {hasSameCity ? `All ${currentHostel.city} hostels` : "All hostels"}
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {relatedHostels.map((hostel) => (
            <HostelCatalogCard key={hostel.id} hostel={hostel} />
          ))}
        </div>
      </div>
    </section>
  );
}
