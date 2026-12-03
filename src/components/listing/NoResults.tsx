import Link from "next/link";
import { focusRing, quickTransition } from "@/lib/ui";

type NoResultsProps = {
  /** The search text, so the message can repeat it back. "" when only filters were used. */
  q: string;
  /** The buyer's country code, kept when clearing so they don't lose it. */
  to: string;
};

/**
 * Shown on /cars when no listing matches, instead of an empty grid.
 *
 * A good empty state does three things:
 *   1. Says what happened, using the buyer's own words (No cars match "porsche").
 *   2. Suggests what to try next.
 *   3. Gives one clear way out (Clear search).
 */
export function NoResults({ q, to }: NoResultsProps) {
  return (
    // role="status": screen readers announce it when it appears after a search.
    <div
      role="status"
      className="flex flex-col items-start gap-4 rounded-card border border-dashed border-ghost-edge px-md py-lg sm:px-lg sm:py-xl"
    >
      <h2 className="text-title font-semibold text-balance">
        {/* Only quote the search if there was one; filters alone can also leave nothing. */}
        {q ? <>No cars match &ldquo;{q}&rdquo;</> : "No cars match these filters"}
      </h2>

      <p className="max-w-[48ch] text-body text-pretty text-body-grey">
        Try fewer words, a different make, or search by chassis code, like{" "}
        <span className="font-mono text-headlight-white">JZA80</span> or{" "}
        <span className="font-mono text-headlight-white">FD3S</span>.
      </p>

      {/* Clears the search and filters, but keeps the country (?to=…). */}
      <Link
        href={`/cars?to=${to}`}
        className={`mt-2 inline-flex min-h-11 items-center rounded-button border border-ghost-edge px-5 font-semibold transition-[border-color,transform] ${quickTransition} hover:border-headlight-white active:scale-[0.97] ${focusRing}`}
      >
        Clear search
      </Link>
    </div>
  );
}
