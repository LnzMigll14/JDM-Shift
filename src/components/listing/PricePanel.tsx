import Link from "next/link";
import { VerdictBox } from "@/components/verdict/VerdictBox";
import { destinations, type Destination } from "@/lib/destinations";
import type { Verdict } from "@/lib/eligibility/verdict";
import { formatYen, type Listing } from "@/lib/sample-listings";
import { ghostButton, pillBase, pillOff, pillOn, primaryButton } from "@/lib/ui";

type PricePanelProps = {
  listing: Listing;
  destination: Destination;
  verdict: Verdict;
};

/** The sticky panel on the car page: price, country, verdict, cost estimate, actions. */
export function PricePanel({ listing, destination, verdict }: PricePanelProps) {
  // The cost engine (src/lib/cost) doesn't exist yet: only the car price is known.
  const costRows = [
    { label: "Car price", value: formatYen(listing.priceJpy) },
    { label: "Export and port fees", value: "—" },
    { label: "Ocean shipping", value: "—" },
    { label: "Duty and tax", value: "—" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-6 rounded-panel border border-hairline bg-panel p-md sm:p-lg">
        {/* Price */}
        <div>
          <p className="text-small text-muted-grey">Price in Japan</p>
          <p className="font-display font-stretch-125% font-extrabold text-headline tabular-nums">
            {formatYen(listing.priceJpy)}
          </p>
        </div>

        {/* Shipping to: links, not buttons. Each reloads the page with ?to=…, so no state is needed.
            scroll={false} keeps the page where it is instead of jumping to the top. */}
        <div>
          <p id="panel-ship-to" className="mb-2 text-small font-semibold">
            Shipping to
          </p>
          <div role="group" aria-labelledby="panel-ship-to" className="flex flex-wrap gap-2">
            {destinations.map((d) => {
              const isOn = d.code === destination.code;
              return (
                <Link
                  key={d.code}
                  href={`/cars/${listing.slug}?to=${d.code}`}
                  scroll={false}
                  aria-label={d.fullName}
                  aria-current={isOn ? "true" : undefined}
                  className={`${pillBase} ${isOn ? pillOn : pillOff}`}
                >
                  {d.code.toUpperCase()}
                </Link>
              );
            })}
          </div>
        </div>

        <VerdictBox verdict={verdict} />

        {/* Landed cost: a <dl>, because each row is a label and its value. */}
        <div>
          <h2 className="text-small font-semibold">Estimated landed cost · {destination.fullName}</h2>
          <dl className="mt-2">
            {costRows.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-1 text-small">
                <dt className="text-body-grey">{row.label}</dt>
                <dd className="font-mono tabular-nums">{row.value}</dd>
              </div>
            ))}
            {/* Not yellow: the One Plate Rule keeps yellow for the main button and the "Can import" badge. */}
            <div className="mt-2 flex justify-between gap-4 border-t border-hairline pt-3 font-semibold">
              <dt>Estimated total</dt>
              <dd className="font-mono tabular-nums">—</dd>
            </div>
          </dl>
          <p className="mt-2 text-caption text-fine-print-grey">
            Shipping, duty and tax estimates are coming soon.
          </p>
        </div>

        {/* Actions. Both need an account, so they go to sign-in for now. */}
        <div className="flex flex-col gap-3">
          <Link href="/sign-in" className={primaryButton}>
            Message the seller
          </Link>
          <Link href="/sign-in" className={ghostButton}>
            Save this car
          </Link>
        </div>
      </div>

      {/* Fine print under the card */}
      <div className="flex flex-col gap-2 px-1 text-caption text-pretty text-fine-print-grey">
        <p>This car is listed and sold by an independent seller. JDM Shift doesn&apos;t own or inspect it.</p>
        <p>Car images are AI-generated for illustration only.</p>
      </div>
    </div>
  );
}
