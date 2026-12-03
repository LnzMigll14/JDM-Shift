import type { SheetMark } from "@/lib/auction-sheet";

/**
 * Sample listings used until the database exists (Phase 1).
 * Facts only: the import verdict ("Can import", "US from 2027") is NOT stored here.
 * It's worked out from yearBuilt, monthBuilt and steering for the buyer's country
 * (src/lib/eligibility/verdict.ts).
 *
 * Car images are AI-generated placeholders in public/cars/. Sellers are made up.
 */

/** One photo of a car. */
export type Photo = {
  src: string;
  alt: string;
};

/** What the auction inspector recorded, plus our plain-English reading of it. */
export type AuctionSheet = {
  /** A (like new) to E (poor). */
  exteriorGrade: string;
  interiorGrade: string;
  /** Codes drawn on the body map, e.g. A1 on the front bumper. */
  marks: SheetMark[];
  /** One or two sentences: what the sheet means for a buyer. */
  summary: string;
  /** The inspector's handwritten notes, translated. */
  notes: string[];
};

export type Seller = {
  /** Used in the URL: /sellers/[slug] */
  slug: string;
  name: string;
  type: "Dealer" | "Private owner";
  city: string;
  /** Year they joined JDM Shift. */
  memberSince: number;
};

export type Listing = {
  /** Used in the URL: /cars/[slug] */
  slug: string;
  make: string;
  model: string;
  /** Trim level, e.g. "V-spec", "RZ" (not the auction grade). */
  trim: string;
  /** Factory model code, shown in mono. */
  chassisCode: string;
  yearBuilt: number;
  /** 1–12. Import age rules count from the build month. */
  monthBuilt: number;
  steering: "RHD" | "LHD";
  transmission: "Manual" | "Automatic";
  drive: "RWD" | "FWD" | "AWD";
  /** Engine code and a short description, e.g. "RB26DETT · 2.6 L twin-turbo". */
  engine: string;
  colour: string;
  /** Auction sheet overall grade, e.g. "4", "3.5", "R". */
  auctionGrade: string;
  mileageKm: number;
  /** City in Japan where the car is. */
  city: string;
  /** Asking price in yen, as a plain number. Format it for display, don't store "¥18,500,000". */
  priceJpy: number;
  /** The first photo is the cover, used on cards. */
  photos: Photo[];
  auctionSheet: AuctionSheet;
  seller: Seller;
  /** ISO date the listing went live, for "Just listed" sorting. */
  listedAt: string;
};

export const sampleListings: Listing[] = [
  {
    slug: "1999-nissan-skyline-gt-r-v-spec-bnr34",
    make: "Nissan",
    model: "Skyline GT-R",
    trim: "V-spec",
    chassisCode: "BNR34",
    yearBuilt: 1999,
    monthBuilt: 3,
    steering: "RHD",
    transmission: "Manual",
    drive: "AWD",
    engine: "RB26DETT · 2.6 L twin-turbo",
    colour: "Black",
    auctionGrade: "4",
    mileageKm: 68200,
    city: "Yokohama",
    priceJpy: 18_500_000,
    photos: [
      {
        src: "/cars/gtr-front.webp",
        alt: "Black R34 Nissan Skyline GT-R V-spec in a car park at night",
      },
      {
        src: "/cars/gtr-rear.webp",
        alt: "Rear of the black R34 Skyline GT-R, tail lights on, in an underground car park",
      },
    ],
    auctionSheet: {
      exteriorGrade: "B",
      interiorGrade: "B",
      marks: [
        { code: "A1", part: "front-bumper" },
        { code: "U1", part: "left-rear-door" },
      ],
      summary:
        "A clean, honest car for its age. Two small marks and no repairs recorded, which is rare for an R34.",
      notes: [
        "Small scratch on the front bumper.",
        "Small dent on the left rear quarter.",
        "Aftermarket rear wing fitted.",
      ],
    },
    seller: {
      slug: "sample-dealer-yokohama",
      name: "Sample Dealer Yokohama",
      type: "Dealer",
      city: "Yokohama",
      memberSince: 2025,
    },
    listedAt: "2026-11-30",
  },
  {
    slug: "1997-toyota-supra-rz-jza80",
    make: "Toyota",
    model: "Supra",
    trim: "RZ",
    chassisCode: "JZA80",
    yearBuilt: 1997,
    monthBuilt: 8,
    steering: "RHD",
    transmission: "Manual",
    drive: "RWD",
    engine: "2JZ-GTE · 3.0 L twin-turbo",
    colour: "Red",
    auctionGrade: "3.5",
    mileageKm: 102400,
    city: "Nagoya",
    priceJpy: 9_800_000,
    photos: [
      { src: "/cars/supra-red.webp", alt: "Red A80 Toyota Supra RZ in a car auction yard at dusk" },
    ],
    auctionSheet: {
      exteriorGrade: "C",
      interiorGrade: "B",
      marks: [
        { code: "W1", part: "bonnet" },
        { code: "A2", part: "rear-bumper" },
        { code: "A1", part: "right-front-door" },
      ],
      summary:
        "Used but straight. The bonnet has been repainted and there are a few scratches, but nothing structural.",
      notes: [
        "Bonnet repainted, slight wave in the finish.",
        "Medium scratch on the rear bumper.",
        "Small scratch on the right front door.",
      ],
    },
    seller: {
      slug: "sample-owner-nagoya",
      name: "Sample Owner Nagoya",
      type: "Private owner",
      city: "Nagoya",
      memberSince: 2026,
    },
    listedAt: "2026-11-29",
  },
  {
    slug: "2002-mazda-rx-7-type-rs-fd3s",
    make: "Mazda",
    model: "RX-7",
    trim: "Type RS",
    chassisCode: "FD3S",
    yearBuilt: 2002,
    monthBuilt: 6,
    steering: "RHD",
    transmission: "Manual",
    drive: "RWD",
    engine: "13B-REW · 1.3 L twin-rotor twin-turbo",
    colour: "Silver",
    auctionGrade: "4",
    mileageKm: 87000,
    city: "Saitama",
    priceJpy: 6_200_000,
    photos: [
      { src: "/cars/rx7.webp", alt: "Silver FD3S Mazda RX-7 under a highway overpass at blue hour" },
    ],
    auctionSheet: {
      exteriorGrade: "B",
      interiorGrade: "B",
      marks: [{ code: "A1", part: "right-front-wing" }],
      summary: "A tidy late-model car with one small scratch. A good sheet for an FD.",
      notes: [
        "Small scratch on the right front wing.",
        "Aftermarket exhaust fitted.",
        "Light wear on the driver's seat bolster.",
      ],
    },
    seller: {
      slug: "sample-dealer-saitama",
      name: "Sample Dealer Saitama",
      type: "Dealer",
      city: "Saitama",
      memberSince: 2025,
    },
    listedAt: "2026-11-28",
  },
  {
    slug: "1999-honda-integra-type-r-dc2",
    make: "Honda",
    model: "Integra",
    trim: "Type R",
    chassisCode: "DC2",
    yearBuilt: 1999,
    monthBuilt: 1,
    steering: "RHD",
    transmission: "Manual",
    drive: "FWD",
    engine: "B18C · 1.8 L VTEC",
    colour: "White",
    auctionGrade: "3.5",
    mileageKm: 121000,
    city: "Kobe",
    priceJpy: 4_400_000,
    photos: [
      {
        src: "/cars/integra.webp",
        alt: "White DC2 Honda Integra Type R with a carbon bonnet at a mountain lay-by",
      },
    ],
    auctionSheet: {
      exteriorGrade: "C",
      interiorGrade: "C",
      marks: [
        { code: "A1", part: "front-bumper" },
        { code: "S1", part: "left-rear-arch" },
      ],
      summary:
        "Driven and enjoyed. A small rust spot on the rear arch is worth checking before you commit.",
      notes: [
        "Small rust spot on the left rear arch.",
        "Carbon bonnet fitted.",
        "Seats show wear for the mileage.",
      ],
    },
    seller: {
      slug: "sample-owner-kobe",
      name: "Sample Owner Kobe",
      type: "Private owner",
      city: "Kobe",
      memberSince: 2026,
    },
    listedAt: "2026-11-27",
  },
];

/** "Nissan Skyline GT-R V-spec" */
export function listingTitle(listing: Listing): string {
  return `${listing.make} ${listing.model} ${listing.trim}`;
}

/** 18500000 → "¥18,500,000" */
export function formatYen(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "JPY" }).format(amount);
}

/** 68200 → "68,200 km" */
export function formatKm(km: number): string {
  return `${new Intl.NumberFormat("en-US").format(km)} km`;
}

/** (1999, 3) → "March 1999" */
export function formatBuildDate(year: number, month: number): string {
  return new Date(year, month - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
}

/** The listing with this slug, or undefined if there isn't one. */
export function getListingBySlug(slug: string): Listing | undefined {
  return sampleListings.find((listing) => listing.slug === slug);
}
