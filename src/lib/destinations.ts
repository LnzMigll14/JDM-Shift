/**
 * Countries JDM Shift ships to, with the short fact shown in the Home hero.
 * Wording matches the design canvas. These are guidance only: the eligibility
 * engine (src/lib/eligibility) will hold the actual rules.
 */
export type Destination = {
  /** Short code used in URLs, e.g. /cars?to=us */
  code: "us" | "ca" | "uk" | "au" | "ph";
  /** Button label */
  name: string;
  /** Full country name, for screen readers and page titles */
  fullName: string;
  /** Currency for price estimates */
  currency: "USD" | "CAD" | "GBP" | "AUD" | "PHP";
  /** Bold start of the fact line */
  lead: string;
  /** Rest of the fact line */
  fact: string;
};

export const destinations: Destination[] = [
  {
    code: "us",
    name: "US",
    fullName: "United States",
    currency: "USD",
    lead: "Shipping to the US?",
    fact: "Cars 25 years and older skip federal import standards: today, that's anything built before December 2001.",
  },
  {
    code: "ca",
    name: "Canada",
    fullName: "Canada",
    currency: "CAD",
    lead: "Shipping to Canada?",
    fact: "Cars 15 years and older come in without federal conformity checks. Your province still inspects before you register.",
  },
  {
    code: "uk",
    name: "UK",
    fullName: "United Kingdom",
    currency: "GBP",
    lead: "Shipping to the UK?",
    fact: "Cars over 10 years old don't need type approval, just an MOT and DVLA registration once they land.",
  },
  {
    code: "au",
    name: "Australia",
    fullName: "Australia",
    currency: "AUD",
    lead: "Shipping to Australia?",
    fact: "Cars 25 years and older may come in as older vehicles. You need an import approval before the car ships.",
  },
  {
    code: "ph",
    name: "Philippines",
    fullName: "Philippines",
    currency: "PHP",
    lead: "Shipping to the Philippines?",
    fact: "Right-hand-drive imports are banned with narrow exceptions, so most JDM cars can't come in.",
  },
];

/** The country selected when nothing else is known. */
export const defaultDestination: Destination["code"] = "us";

/** Look up a destination by code, falling back to the default. */
export function getDestination(code: string | null | undefined): Destination {
  return destinations.find((d) => d.code === code) ?? destinations[0];
}
