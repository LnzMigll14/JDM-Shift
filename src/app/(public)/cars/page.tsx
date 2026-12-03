import type { Metadata } from "next";
import { BrowseFilters } from "@/components/listing/BrowseFilters";
import { ListingCard } from "@/components/listing/ListingCard";
import { NoResults } from "@/components/listing/NoResults";
import { getDestination } from "@/lib/destinations";
import { sampleListings } from "@/lib/sample-listings";
import { filterListings, firstValue, parseFilters, type SearchParams } from "@/lib/search";
import { sectionTitle } from "@/lib/ui";

// Sets the browser tab to "Browse cars · JDM Shift" (the template is in app/layout.tsx).
export const metadata: Metadata = { title: "Browse cars" };

// searchParams is a Promise in Next.js 16. SearchParams allows any key, since the filters add several.
type CarsPageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const params = await searchParams;

  // 1. Clean up the URL values once (/cars?q=supra&make=Toyota&grade=4&to=uk).
  const filters = parseFilters(params);

  // 2. Turn the country code into the full country. Unknown codes fall back to the US.
  const destination = getDestination(firstValue(params.to));

  // 3. The cars to show.
  const results = filterListings(sampleListings, filters);

  return (
    <main className="mx-auto w-full max-w-browse px-md py-xl sm:px-lg">
      {/* Header row: title left, sort right. Wraps to two lines on phones. */}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className={`max-w-[22ch] ${sectionTitle}`}>
          Cars you can bring to {destination.inSentence}
        </h1>
        {/* Sort select goes here (step 5) */}
      </div>

      {/* Body: one column on phones, sidebar + results from lg (1024px). */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <BrowseFilters filters={filters} to={destination.code} />

        <div className="flex flex-col gap-4">
          {/* "1 car", "4 cars": pick the word with condition ? a : b. */}
          <p className="text-small text-muted-grey">
            {results.length} {results.length === 1 ? "car" : "cars"}
          </p>

          {/* Nothing matched? Show the empty state instead of an empty grid. */}
          {results.length === 0 ? (
            <NoResults q={filters.q} to={destination.code} />
          ) : (
            // 1 column on phones, 2 from 640px, 3 from 1280px (the sidebar takes room until then).
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((listing) => (
                <ListingCard key={listing.slug} listing={listing} destination={destination} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
