import Link from "next/link";
import type { Seller } from "@/lib/sample-listings";
import { blockTitle, focusRing } from "@/lib/ui";

type SellerCardProps = {
  seller: Seller;
};

/** "The seller": who's selling, where they are, and a way to see their other cars. */
export function SellerCard({ seller }: SellerCardProps) {
  // "Sample Dealer Yokohama" → "SD": the first letter of the first two words.
  const initials = seller.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <section aria-labelledby="the-seller" className="flex flex-col gap-5">
      <h2 id="the-seller" className={blockTitle}>
        The seller
      </h2>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-card border border-hairline bg-panel p-4 sm:p-5">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          {/* aria-hidden: the name right next to it already says who this is. */}
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-chip font-display font-stretch-125% font-extrabold"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <p className="font-semibold">{seller.name}</p>
            <p className="text-small text-muted-grey">
              {seller.type} · {seller.city} · Verified seller since {seller.memberSince}
            </p>
          </div>
        </div>

        <Link
          href={`/sellers/${seller.slug}`}
          className={`text-small font-medium underline underline-offset-4 hover:text-kei-plate-yellow ${focusRing}`}
        >
          See this seller&apos;s cars
        </Link>
      </div>
    </section>
  );
}
