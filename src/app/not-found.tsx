import Link from "next/link";
import Description from "@/components/utils/Description";
import Heading from "@/components/utils/Heading";

export default function NotFound() {
  return (
    <main className="flex w-full flex-1 items-center justify-center px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:px-20 lg:pt-32 lg:pb-20">
      <div className="max-w-width mx-auto w-full">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-[32px] border border-beige bg-cream px-6 py-12 text-center sm:px-12 sm:py-16">
          <span className="rounded-full bg-black px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-yellow">
            404 &middot; Page not found
          </span>

          <Heading
            firstText="Wrong turn."
            secondText="No room here."
            className="mt-6"
            secondTextClassName="mt-1 inline-block rounded-xl bg-yellow px-4 py-1 text-black sm:rounded-2xl"
          />

          <Description
            text="Looks like this page moved out or doesn't exist. Let's get you back to finding your Hive."
            className="mt-5 max-w-md"
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-yellow transition-colors hover:bg-brown"
            >
              Back to home
            </Link>
            <Link
              href="/#hostels"
              className="rounded-full border border-black/30 bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:border-black"
            >
              Explore hostels
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
