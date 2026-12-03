import Image from "next/image";
import Link from "next/link";
import { VerdictBadge } from "@/components/verdict/VerdictBadge";
import { getDestination, type Destination } from "@/lib/destinations";
import { getVerdict } from "@/lib/eligibility/verdict";
import { formatKm, formatYen, listingTitle, type Listing } from "@/lib/sample-listings";
import { focusRing } from "@/lib/ui";

type ListingCardProps = {
  listing: Listing;
  /** The buyer's country, for the badge. Defaults to the US (e.g. on the home page). */
  destination?: Destination;
};

/**
 * One car in a grid: photo, spec line, name, mileage, price and the import badge.
 * The whole card is one link, so it's one tap target and one Tab stop.
 */
export function ListingCard({ listing, destination = getDestination(undefined) }: ListingCardProps) {
  // Same verdict as the car page, so the card and the page never disagree.
  const verdict = getVerdict(listing, destination);
  const cover = listing.photos[0];

  return (
    <Link
      // ?to= carries the country over, so the car page opens on the same one.
      href={`/cars/${listing.slug}?to=${destination.code}`}
      className={`group flex flex-col overflow-hidden rounded-card border border-hairline bg-panel transition-[transform,border-color] duration-200 ease-out-strong hover:-translate-y-0.5 hover:border-hover-edge ${focusRing}`}
    >
      {/* Photo well: a fixed 4:3 shape, so cards line up even before the images load. */}
      <div className="relative aspect-4/3 overflow-hidden bg-photo-well">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
        />
      </div>

      {/* flex-1 lets this part fill the card, and mt-auto on the price row pins it to the bottom,
          so prices line up across a row even when one car name wraps onto two lines. */}
      <div className="flex flex-1 flex-col gap-2.5 px-[18px] pt-[18px] pb-5">
        {/* The Spec Sheet Rule: car data in mono. */}
        <div className="flex justify-between gap-2.5 font-mono text-label text-muted-grey">
          <span>
            {listing.yearBuilt} · {listing.chassisCode}
          </span>
          <span>Grade {listing.auctionGrade}</span>
        </div>

        <h3 className="text-title-sm font-semibold text-balance">{listingTitle(listing)}</h3>

        <p className="text-small text-muted-grey">
          {formatKm(listing.mileageKm)} · {listing.city}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-hairline pt-3.5">
          <span className="text-title-sm font-semibold tabular-nums">{formatYen(listing.priceJpy)}</span>
          {/* "Can import · UK". The "later" badge already names the country ("US from 2027"). */}
          <VerdictBadge
            verdict={verdict}
            suffix={verdict.status === "later" ? undefined : destination.name}
          />
        </div>
      </div>
    </Link>
  );
}
