/**
 * JDM terms buyers meet on listings, auction sheets and import paperwork.
 * Used by the Home "Words you'll meet" section (featured terms) and the full /glossary page (all terms).
 */
export type GlossaryTerm = {
  /** Used for links like /glossary#auction-grade */
  slug: string;
  term: string;
  /** Japanese name, shown next to the term on the glossary page. Optional. */
  ja?: string;
  definition: string;
  /** Groups terms on the glossary page. */
  category: "listing" | "importing" | "car";
  /** Shown in the Home preview when true. */
  featured?: boolean;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "auction-grade",
    term: "Auction grade",
    ja: "評価点",
    definition:
      "An inspector's overall score for the car, usually 1 to 6. Higher is cleaner; R or RA means it has been repaired.",
    category: "listing",
    featured: true,
  },
  {
    slug: "auction-sheet",
    term: "Auction sheet",
    ja: "オークションシート",
    definition:
      "The inspection report, in Japanese, with a body map of every dent and scratch. Ask for it on any car you're serious about.",
    category: "listing",
    featured: true,
  },
  {
    slug: "chassis-code",
    term: "Chassis code",
    ja: "型式",
    definition: "The factory model code, like JZA80 or FD3S. It pins down the exact generation and engine.",
    category: "listing",
    featured: true,
  },
  {
    slug: "landed-cost",
    term: "Landed cost",
    definition: "What the car costs once it's in your country: price, export, shipping, duty and tax together.",
    category: "importing",
    featured: true,
  },
  {
    slug: "25-year-rule",
    term: "25-year rule",
    definition:
      "In the US, a car built for another market can usually be imported once it's 25 years old. Other countries set their own limits.",
    category: "importing",
    featured: true,
  },
  {
    slug: "rhd",
    term: "RHD",
    ja: "右ハンドル",
    definition: "Right-hand drive. Almost every JDM car has it, and a few countries restrict importing it.",
    category: "car",
    featured: true,
  },
  // Glossary page only (not featured on Home):
  {
    slug: "interior-grade",
    term: "Interior grade",
    ja: "内装評価",
    definition: "A letter from A (like new) to E (poor) for seats, trim and dash.",
    category: "listing",
  },
  {
    slug: "shaken",
    term: "Shaken",
    ja: "車検",
    definition: "Japan's roadworthiness inspection. A car \"with shaken\" was road-legal in Japan until that date.",
    category: "listing",
  },
  {
    slug: "export-certificate",
    term: "Export certificate",
    ja: "輸出抹消仮登録証明書",
    definition: "Issued when the car is deregistered for export. Customs use it as proof of ownership and age.",
    category: "importing",
  },
  {
    slug: "roro",
    term: "RoRo",
    definition: "Roll-on/roll-off shipping: the car is driven onto the ship. Usually cheaper than a container.",
    category: "importing",
  },
  {
    slug: "jdm",
    term: "JDM",
    definition:
      "Japanese domestic market: cars built to be sold in Japan, often with different engines or trims from export versions.",
    category: "car",
  },
  {
    slug: "kei-car",
    term: "Kei car",
    ja: "軽自動車",
    definition: "Japan's small-car class with yellow number plates, limited to 660cc engines.",
    category: "car",
  },
];

/** The six terms shown in the Home "Words you'll meet" section. */
export function featuredTerms(): GlossaryTerm[] {
  return glossaryTerms.filter((t) => t.featured);
}