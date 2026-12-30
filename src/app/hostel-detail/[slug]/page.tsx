import type { Metadata } from "next";
import HostelDetail from "@/components/hostels/HostelDetail";
import RelatedHostels from "@/components/hostels/RelatedHostels";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";
import { getHostelDetailMetadata } from "@/lib/detail-metadata";

interface HostelDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: HostelDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getHostelDetailMetadata(slug);
}

export default async function HostelDetailPage({
  params,
}: HostelDetailPageProps) {
  const { slug } = await params;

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
