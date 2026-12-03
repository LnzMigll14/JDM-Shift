import type { Listing } from "@/lib/sample-listings";

/**
 * Filtering for the /cars page.
 *
 * Plain functions: URL values in, clean filters out; listings in, listings out. No React,
 * so they're easy to test with Vitest later (src/lib/search.test.ts).
 */

/** What Next.js gives a page from the URL. A key used twice (?make=Nissan&make=Toyota) arrives as an array. */
export type SearchParams = Record<string, string | string[] | undefined>;

/** The filters after parsing: clean types, ready to use. */
export type ListingFilters = {
  /** Free text: matches make, model, trim or chassis code. "" means no search. */
  q: string;
  /** Ticked makes. [] means any make. */
  makes: string[];
  yearFrom?: number;
  yearTo?: number;
  /** Lowest auction grade to show, e.g. 3.5. */
  minGrade?: number;
  transmission?: Listing["transmission"];
};

/** Choices shown in the filter panel. */
export const makeOptions = ["Honda", "Mazda", "Mitsubishi", "Nissan", "Subaru", "Toyota"];
export const gradeOptions = ["3", "3.5", "4", "4.5"];

/** One value: if the key appeared twice, take the first. */
export function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Every value, always as an array (none → []). */
function allValues(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

/** "1990" → 1990. Empty or not a number → undefined (no filter). */
function toNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

/**
 * Turns the raw URL values into ListingFilters.
 * The URL is messy (missing, empty, doubled or wrong values like ?grade=banana): clean it once here,
 * so everything after this can trust the types.
 */
export function parseFilters(params: SearchParams): ListingFilters {
  const transmission = firstValue(params.transmission);

  return {
    q: firstValue(params.q) ?? "",
    makes: allValues(params.make),
    yearFrom: toNumber(firstValue(params.yearFrom)),
    yearTo: toNumber(firstValue(params.yearTo)),
    minGrade: toNumber(firstValue(params.grade)),
    // Only accept the two real values; anything else typed into the URL is ignored.
    transmission: transmission === "Manual" || transmission === "Automatic" ? transmission : undefined,
  };
}

/** Keeps the listings that pass every filter that's set. A filter that isn't set lets everything through. */
export function filterListings(listings: Listing[], filters: ListingFilters): Listing[] {
  const query = filters.q.trim().toLowerCase();

  return listings.filter((listing) => {
    // Each check returns false as soon as the car fails one. Reaching the end means it passed them all.
    if (query) {
      const text = `${listing.make} ${listing.model} ${listing.trim} ${listing.chassisCode}`;
      if (!text.toLowerCase().includes(query)) return false;
    }
    if (filters.makes.length > 0 && !filters.makes.includes(listing.make)) return false;
    if (filters.yearFrom && listing.yearBuilt < filters.yearFrom) return false;
    if (filters.yearTo && listing.yearBuilt > filters.yearTo) return false;
    if (filters.minGrade) {
      // Grades are text: "4", "3.5", or "R" for repaired. Number("R") is NaN, so R cars are left out.
      const grade = Number(listing.auctionGrade);
      if (Number.isNaN(grade) || grade < filters.minGrade) return false;
    }
    if (filters.transmission && listing.transmission !== filters.transmission) return false;
    return true;
  });
}
