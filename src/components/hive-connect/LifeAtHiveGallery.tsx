import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../animation/ScrollReveal";
import Heading from "../utils/Heading";
import { info_data } from "@/data/info";
import { useAssets } from "@/data/assets";

interface GalleryItem {
  image: string;
  tag: string;
}

export default function LifeAtHiveGallery() {
  const assets = useAssets();
  const galleryItems: GalleryItem[] = [
    { image: assets.life1, tag: "#Socialevents" },
    { image: assets.life2, tag: "#Betterliving" },
    { image: assets.life3, tag: "#Life@hive" },
    { image: assets.life4, tag: "#Studentlife" },
    { image: assets.life5, tag: "#HiveSocial" },
    { image: assets.life6, tag: "#Luxuryliving" },
    { image: assets.life7, tag: "#Life@hive" },
    { image: assets.life8, tag: "#Studentlife" },
  ];

  const instagramLink = info_data.social.find(
    (item) => item.name === "Instagram",
  );

  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="max-w-width mx-auto space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-20">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading firstText="#LifeAtHive" />

          <Link
            href={instagramLink?.href ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center justify-center rounded-full border border-black bg-white px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-yellow sm:text-sm"
          >
            Follow on Instagram
          </Link>
        </ScrollReveal>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {galleryItems.map((item, index) => (
            <ScrollReveal
              key={index}
              delay={(index % 5) * 0.05}
              duration={0.55}
            >
              <div className="group relative aspect-square w-full overflow-hidden rounded-2xl bg-beige/40 sm:rounded-3xl">
                <Image
                  src={item.image}
                  alt={item.tag}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-[11px] sm:text-[12px] font-bold text-black">
                  {item.tag}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
