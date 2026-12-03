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
  /** The name as it reads mid-sentence: "the United States", "Canada" */
  inSentence: string;
  /** Currency for price estimates */
  currency: "USD" | "CAD" | "GBP" | "AUD" | "PHP";
  /** Bold start of the fact line */
  lead: string;
  /** Rest of the fact line */
  fact: string;
  /** Minimum age in years before a car can come in under the age rule. 0 = no age rule. */
  minAge: number;
  /** True when right-hand-drive cars are banned. */
  rhdBanned: boolean;
  /** The rule in plain words, shown in the car page's verdict box. */
  rule: string;
};

export const destinations: Destination[] = [
  {
    code: "us",
    name: "US",
    fullName: "United States",
    inSentence: "the United States",
    currency: "USD",
    minAge: 25,
    rhdBanned: false,
    rule: "The US lets cars this age in without meeting the federal safety and emissions rules for new imports.",
    lead: "Shipping to the US?",
    fact: "Cars 25 years and older skip federal import standards: today, that's anything built before December 2001.",
  },
  {
    code: "ca",
    name: "Canada",
    fullName: "Canada",
    inSentence: "Canada",
    currency: "CAD",
    minAge: 15,
    rhdBanned: false,
    rule: "Canada lets cars this age in without federal conformity checks. Your province still inspects it before you register it.",
    lead: "Shipping to Canada?",
    fact: "Cars 15 years and older come in without federal conformity checks. Your province still inspects before you register.",
  },
  {
    code: "uk",
    name: "UK",
    fullName: "United Kingdom",
    inSentence: "the United Kingdom",
    currency: "GBP",
    minAge: 0,
    rhdBanned: false,
    rule: "The UK has no age limit. Cars over 10 years old skip type approval and need an MOT and DVLA registration once they land.",
    lead: "Shipping to the UK?",
    fact: "Cars over 10 years old don't need type approval, just an MOT and DVLA registration once they land.",
  },
  {
    code: "au",
    name: "Australia",
    fullName: "Australia",
    inSentence: "Australia",
    currency: "AUD",
    minAge: 25,
    rhdBanned: false,
    rule: "Australia lets cars this age in as older vehicles. You need an import approval before the car ships.",
    lead: "Shipping to Australia?",
    fact: "Cars 25 years and older may come in as older vehicles. You need an import approval before the car ships.",
  },
  {
    code: "ph",
    name: "Philippines",
    fullName: "Philippines",
    inSentence: "the Philippines",
    currency: "PHP",
    minAge: 0,
    rhdBanned: true,
    rule: "The Philippines bans right-hand-drive imports, with narrow exceptions.",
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