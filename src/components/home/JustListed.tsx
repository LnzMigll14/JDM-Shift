import Link from "next/link";
import { ListingCard } from "@/components/listing/ListingCard";
import { sampleListings } from "@/lib/sample-listings";
import { focusRing, pageColumn, quickTransition, sectionTitle, sectionY } from "@/lib/ui";

/**
 * Home: the four newest listings.
 * Sorts a copy ([...]) so the shared sampleListings array is never changed.
 */
export function JustListed() {
  const latest = [...sampleListings]
    .sort((a, b) => b.listedAt.localeCompare(a.listedAt))
    .slice(0, 4);

  return (
    <section aria-labelledby="just-listed">
      <div className={`${pageColumn} ${sectionY} flex flex-col gap-8 md:gap-9`}>
        {/* items-baseline lines the link up with the heading's text, not the bottom of its box. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="just-listed" className={sectionTitle}>
            Just listed cars
          </h2>
          {/* py-3 -my-3 gives a 44px tall tap area without moving the visible underline. */}
          <Link
            href="/cars"
            className={`group -my-3 py-3 text-[15px] font-medium ${focusRing}`}
          >
            <span
              className={`border-b border-ghost-edge pb-0.5 transition-colors ${quickTransition} group-hover:border-kei-plate-yellow`}
            >
              View all cars
            </span>
          </Link>
        </div>

        {/* 1 column on phones, 2 from 640px, 4 from 1024px. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {latest.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
