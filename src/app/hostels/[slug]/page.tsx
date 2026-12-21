import { notFound } from "next/navigation";
import HostelDetail from "@/components/hostels/HostelDetail";
import RelatedHostels from "@/components/hostels/RelatedHostels";
import { allHostels } from "@/data/hostels";
import GeneralCta from "@/components/utils/GeneralCta";

export function generateStaticParams() {
  return allHostels.map((hostel) => ({
    slug: hostel.id,
  }));
}

export default async function HostelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hostel = allHostels.find((item) => item.id === slug);

  if (!hostel) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <HostelDetail hostel={hostel} />
      <RelatedHostels currentHostel={hostel} />
      <GeneralCta
        text="See your room before you book it."
        description="Schedule a visit or get a callback — the team replies the same day."
        buttons={[
          { type: "link", label: "Schedule a visit", href: "#" },
          // { type: "button", label: "Partner with us", onClick: handleOpenModal },
          { type: "link", label: "Call 82384 82384", href: "#" },
        ]}
      />
    </main>
  );
}
