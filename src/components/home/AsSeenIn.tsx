"use client";

import Image from "next/image";
import { useAssets } from "@/data/assets";

export default function AsSeenIn() {
  const assets = useAssets();

  const clients = [
    { src: assets.client1, alt: "YourStory", width: 280, height: 42 },
    { src: assets.client2, alt: "Business Standard", width: 280, height: 42 },
    { src: assets.client3, alt: "StoryWriter", width: 260, height: 49 },
    { src: assets.client4, alt: "Republic News Today", width: 259, height: 119 },
  ];

  const marqueeClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="w-full py-6 sm:py-8">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col items-start gap-5 border-y border-beige py-6 sm:flex-row sm:items-center sm:gap-10 sm:py-8">
          <span className="shrink-0 text-[13px] sm:text-[15px] font-medium text-brown/80">
            As seen in
          </span>

          <div className="w-full flex-1 overflow-hidden">
            <div className="client-marquee-track flex w-max items-center">
              {marqueeClients.map((client, index) => (
                <div
                  key={`${client.alt}-${index}`}
                  className="client-logo shrink-0 pr-10 sm:pr-14 lg:pr-16"
                >
                  <Image
                    src={client.src}
                    alt={client.alt}
                    width={client.width}
                    height={client.height}
                    className="h-7 w-auto object-contain sm:h-8"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes client-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-25%);
          }
        }

        .client-marquee-track {
          animation: client-marquee 22s linear infinite;
        }

        .client-marquee-track:has(.client-logo:hover) {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
