"use client";

import { use } from "react";
import HostelDetail from "@/components/hostels/HostelDetail";
import RelatedHostels from "@/components/hostels/RelatedHostels";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";

export default function HostelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <HostelDetail slug={slug} />
      <RelatedHostels slug={slug} />
      <GeneralCta
        text="See your room before you book it."
        description="Schedule a visit or get a callback — the team replies the same day."
        buttons={[
          { type: "modal", label: "Schedule a visit", modal: "schedule-visit" },
          {
            type: "link",
            label: `Call ${info_data.mobile}`,
            href: `tel:${info_data.mobile}`,
          },
        ]}
      />
    </main>
  );
}
