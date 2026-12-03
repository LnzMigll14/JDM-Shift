import type { Destination } from "@/lib/destinations";
import type { Listing } from "@/lib/sample-listings";

/**
 * TEMPORARY rough import check, until the full eligibility engine exists.
 * Only two rules: right-hand-drive bans, and the minimum age counted from the build month.
 * Used by the car page's verdict box and the badges on listing cards, so they always agree.
 */

export type Verdict = {
  status: "can" | "later" | "cannot";
  /** Short badge text: "Can import", "US from 2027", "Can't import". */
  badge: string;
  /** One or two plain sentences saying why. */
  reason: string;
};

/** The 1st of the month a car becomes old enough, e.g. built March 2001 + 25 → 1 March 2026. */
export function getEligibleFrom(yearBuilt: number, monthBuilt: number, destination: Destination): Date {
  // Months in JavaScript dates count from 0, so March is 2.
  return new Date(yearBuilt + destination.minAge, monthBuilt - 1, 1);
}


export function getVerdict(listing: Listing, destination: Destination, today = new Date()): Verdict {
  // Rule 1: a right-hand-drive ban stops it whatever its age.
  if (destination.rhdBanned && listing.steering === "RHD") {
    return {
      status: "cannot",
      badge: "Can't import",
      reason: `This car is right-hand drive. ${destination.rule}`,
    };
  }

  // Rule 2: age. It becomes eligible on the 1st of its build month, minAge years later.
  // (Months in JavaScript dates count from 0, so March is 2.)
  const eligibleFrom = getEligibleFrom(listing.yearBuilt, listing.monthBuilt, destination);

  if (today >= eligibleFrom) {
    return {
      status: "can",
      badge: "Can import",
      reason:
        destination.minAge > 0
          ? `Built in ${listing.yearBuilt}, so it's over ${destination.minAge} years old. ${destination.rule}`
          : destination.rule,
    };
  }

  const month = eligibleFrom.toLocaleString("en-US", { month: "long" });
  const year = eligibleFrom.getFullYear();
  return {
    status: "later",
    badge: `${destination.name} from ${year}`,
    reason: `It turns ${destination.minAge} in ${month} ${year}. Until then it can't come into ${destination.inSentence} under the age rule.`,
  };
}
