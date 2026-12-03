import { formatBuildDate, formatKm, type Listing } from "@/lib/sample-listings";
import { blockTitle } from "@/lib/ui";

type SpecGridProps = {
  listing: Listing;
};

/**
 * "The car": the key facts as a grid of label/value pairs.
 * A <dl> (description list), like the glossary. Values in mono (The Spec Sheet Rule).
 * gap-px over a hairline background draws the 1px lines between the cells.
 */
export function SpecGrid({ listing }: SpecGridProps) {
  const specs = [
    { label: "Built", value: formatBuildDate(listing.yearBuilt, listing.monthBuilt) },
    { label: "Mileage", value: formatKm(listing.mileageKm) },
    { label: "Transmission", value: listing.transmission },
    { label: "Drive · steering", value: `${listing.drive} · ${listing.steering}` },
    { label: "Engine", value: listing.engine },
    { label: "Chassis code", value: listing.chassisCode },
    { label: "Colour", value: listing.colour },
    { label: "Auction grade", value: listing.auctionGrade },
    { label: "Location", value: listing.city },
  ];

  return (
    <section aria-labelledby="the-car" className="flex flex-col gap-5">
      <h2 id="the-car" className={blockTitle}>
        The car
      </h2>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline bg-hairline sm:grid-cols-3">
        {specs.map((spec) => (
          <div key={spec.label} className="flex flex-col gap-1 bg-panel p-4">
            <dt className="text-caption text-muted-grey">{spec.label}</dt>
            <dd className="font-mono text-small text-pretty">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
