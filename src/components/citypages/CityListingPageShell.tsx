import CityHostelsCatalog, {
  type CityHostelsCatalogProps,
} from "@/components/citypages/CityHostelsCatalog";
import CityFooterLinks from "@/components/citypages/CityFooterLinks";
import GeneralCta from "@/components/utils/GeneralCta";
import { info_data } from "@/data/info";
import { getCityFooterColumns } from "@/lib/city-listing-helpers";

export default async function CityListingPageShell(
  props: CityHostelsCatalogProps
) {
  const footer = await getCityFooterColumns(props.citySlug);

  return (
    <main className="w-full min-h-screen pt-17 sm:pt-21 lg:pt-21">
      <CityHostelsCatalog {...props} />
      <CityFooterLinks
        citySlug={props.citySlug}
        columns={footer?.columns}
        cityName={footer?.cityName || props.cityName}
      />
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
