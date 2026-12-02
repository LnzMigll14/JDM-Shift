/**
 * Sample listings used until the database exists (Phase 1).
 * Facts only: the import verdict ("Can import · US", "US from 2027") is NOT stored here.
 * It will come from the eligibility engine (src/lib/eligibility), which reads
 * yearBuilt, monthBuilt and steering for the buyer's destination.
 *
 * Car images are AI-generated placeholders in public/cars/.
 */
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
  /** Auction sheet overall grade, e.g. "4", "3.5", "R". */
  auctionGrade: string;
  mileageKm: number;
  /** City in Japan where the car is. */
  city: string;
  /** Asking price in yen, as a plain number. Format it for display, don't store "¥18,500,000". */
  priceJpy: number;
  image: string;
  imageAlt: string;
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
    auctionGrade: "4",
    mileageKm: 68200,
    city: "Yokohama",
    priceJpy: 18_500_000,
    image: "/cars/gtr-front.webp",
    imageAlt: "Black R34 Nissan Skyline GT-R V-spec in a car park at night",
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
    auctionGrade: "3.5",
    mileageKm: 102400,
    city: "Nagoya",
    priceJpy: 9_800_000,
    image: "/cars/supra-red.webp",
    imageAlt: "Red A80 Toyota Supra RZ in a car auction yard at dusk",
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
    auctionGrade: "4",
    mileageKm: 87000,
    city: "Saitama",
    priceJpy: 6_200_000,
    image: "/cars/rx7.webp",
    imageAlt: "Silver FD3S Mazda RX-7 under a highway overpass at blue hour",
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
    auctionGrade: "3.5",
    mileageKm: 121000,
    city: "Kobe",
    priceJpy: 4_400_000,
    image: "/cars/integra.webp",
    imageAlt: "White DC2 Honda Integra Type R with a carbon bonnet at a mountain lay-by",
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
