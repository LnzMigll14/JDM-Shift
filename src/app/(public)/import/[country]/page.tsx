import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgeCheck } from "@/components/import/AgeCheck";
import { AtAGlance } from "@/components/import/AtAGlance";
import { CountrySwitcher } from "@/components/import/CountrySwitcher";
import { destinations, getDestination } from "@/lib/destinations";
import { getImportGuide } from "@/lib/import-guides";
import { pageColumn, sectionTitle } from "@/lib/ui";

/**
 * How importing works: /import/[country], e.g. /import/us or /import/uk
 *
 * One page template for all five countries. The words come from src/lib/import-guides.ts.
 */

// params is a Promise in Next.js 16, same as on the car page.
type ImportPageProps = {
  params: Promise<{ country: string }>;
};

// Tells Next.js which [country] values exist, so it builds all five pages ahead of time.
export function generateStaticParams() {
  return destinations.map((destination) => ({ country: destination.code }));
}

// Any code not in the list above (/import/xx) is a 404 instead of a blank guide.
export const dynamicParams = false;

// Rebuild the pages once a day, so "today" in the age check stays current.
export const revalidate = 86400;

// Tab title: "Importing to the United Kingdom · JDM Shift".
export async function generateMetadata({ params }: ImportPageProps): Promise<Metadata> {
  const { country } = await params;
  return { title: `Importing to ${getDestination(country).inSentence}` };
}

export default async function ImportPage({ params }: ImportPageProps) {
  const { country } = await params;
  const guide = getImportGuide(country);

  // dynamicParams already blocks unknown codes; this also tells TypeScript `guide` exists below.
  if (!guide) notFound();

  const destination = getDestination(country);

  return (
    <main className={`${pageColumn} py-xl`}>
      {/* Header */}
      <h1 className={`max-w-[24ch] ${sectionTitle}`}>
        Importing a JDM car to {destination.inSentence}
      </h1>
      <p className="mt-4 max-w-[52ch] text-lead text-pretty text-body-grey">{guide.intro}</p>

      {/* Country switcher: US · Canada · UK · Australia · Philippines */}
      <div className="mt-6">
        <CountrySwitcher current={destination.code} />
      </div>

      {/*
        Two blocks, written in the order a phone shows them:
          1. At a glance (the summary card)   2. the guide itself
        From lg, the card moves to a right-hand column and sticks while you scroll.
        items-start: without it the card stretches to the full row height and can't stick.
      */}
      <div className="mt-xl grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1">
          <AtAGlance
            facts={guide.facts}
            reviewed={guide.reviewed}
            ctaHref={`/cars?to=${destination.code}`}
            // The Philippines bans RHD, so "cars you can import" would open a list of "Can't import".
            ctaLabel={destination.rhdBanned ? "Browse cars" : "See cars you can import"}
          />
        </div>

        <div className="flex flex-col gap-xl lg:col-start-1 lg:row-start-1">
          {/* Only where there's an age rule: the US, Canada and Australia. */}
          {destination.minAge > 0 && <AgeCheck destination={destination} />}

          {/* Next: The steps, What you pay, Paperwork */}
        </div>
      </div>
    </main>
  );
}
