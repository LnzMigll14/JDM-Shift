import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuctionSheet } from "@/components/listing/AuctionSheet";
import { Breadcrumb } from "@/components/listing/Breadcrumb";
import { CarGallery } from "@/components/listing/CarGallery";
import { PricePanel } from "@/components/listing/PricePanel";
import { SellerCard } from "@/components/listing/SellerCard";
import { SpecGrid } from "@/components/listing/SpecGrid";
import { getDestination } from "@/lib/destinations";
import { getVerdict } from "@/lib/eligibility/verdict";
import { formatKm, getListingBySlug, listingTitle } from "@/lib/sample-listings";
import { firstValue, type SearchParams } from "@/lib/search";

/**
 * Car detail page: /cars/[slug], e.g. /cars/1999-nissan-skyline-gt-r-v-spec-bnr34?to=uk
 *
 * The folder name [slug] is a dynamic segment: whatever is in the URL arrives as params.slug.
 * ?to= picks the buyer's country, which changes the verdict and the cost estimate.
 */

// Like searchParams, params is a Promise in Next.js 16.
type CarPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

// The tab title is the car's name ("Nissan Skyline GT-R V-spec · JDM Shift").
// A function instead of `export const metadata`, because it depends on which car it is.
export async function generateMetadata({ params }: CarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  return { title: listing ? listingTitle(listing) : "Car not found" };
}

export default async function CarPage({ params, searchParams }: CarPageProps) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);

  // No car with this slug? Show the 404 page. Code after this line knows `listing` exists.
  if (!listing) notFound();

  const destination = getDestination(firstValue((await searchParams).to));
  const verdict = getVerdict(listing, destination);

  return (
    <main className="mx-auto w-full max-w-page px-md py-lg sm:px-lg">
      <Breadcrumb
        items={[
          { label: "Browse cars", href: `/cars?to=${destination.code}` },
          { label: listing.make, href: `/cars?make=${listing.make}&to=${destination.code}` },
          { label: `${listing.model} ${listing.trim}` },
        ]}
      />

      {/* Spec line + title */}
      <p className="mt-6 font-mono text-label text-muted-grey">
        {listing.yearBuilt} · {listing.chassisCode} · {formatKm(listing.mileageKm)} · {listing.city}
      </p>
      <h1 className="mt-2 font-display font-stretch-125% font-extrabold text-headline-lg uppercase text-balance">
        {listingTitle(listing)}
      </h1>

      {/*
        Three blocks in a grid, written in the order a phone shows them:
          1. gallery   2. price panel   3. details (the car, auction sheet, seller)
        From lg, the panel moves to a right-hand column spanning both rows (col-start-2 row-span-2),
        so the gallery and the details stack on the left beside it.
      */}
      <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="lg:col-start-1 lg:row-start-1">
          <CarGallery photos={listing.photos} />
        </div>

        {/* self-start: without it the aside stretches to the grid's full height and can't stick.
            sticky top-6: once you scroll, it stops 24px from the top and stays in view. */}
        <aside
          aria-label="Price and import"
          className="lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
        >
          <PricePanel listing={listing} destination={destination} verdict={verdict} />
        </aside>

        <div className="flex flex-col gap-xl lg:col-start-1 lg:row-start-2">
          <SpecGrid listing={listing} />
          <AuctionSheet listing={listing} />
          <SellerCard seller={listing.seller} />
        </div>
      </div>
    </main>
  );
}
