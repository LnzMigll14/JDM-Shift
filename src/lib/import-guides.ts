import type { Destination } from "@/lib/destinations";

/**
 * The "How importing works" guide for each country: /import/us, /import/uk and so on.
 * The words live here; the page at app/(public)/import/[country] only lays them out.
 *
 * Guidance only. Rules and rates change, so check each country against its official
 * source before launch, and keep the wording general.
 */
export type ImportGuide = {
  code: Destination["code"];
  intro: string;
  /** "At a glance" facts. mono: true for codes and form numbers (the Spec Sheet Rule). */
  facts: { label: string; value: string; mono?: boolean }[];
  /** The steps in order. */
  steps: { title: string; body: string }[];
  /** What you pay, beyond the car's price. */
  costs: { label: string; body: string }[];
  /** Documents and forms to have ready. */
  paperwork: string[];
  /** Where to check the details. Shown as a link at the end of the guide. */
  source: { name: string; url: string };
  /**
   * When someone last checked this guide against the official source: "2026-11-30".
   * Leave it out until it has really been checked, and the "Last reviewed" row won't show.
   */
  reviewed?: string;
};

export const importGuides: ImportGuide[] = [
  // ─── United States ───────────────────────────────────────────────
  {
    code: "us",
    intro:
      "Most JDM cars can come into the US once they're 25 years old. Here's the path from listing to plates.",
    facts: [
      { label: "Age rule", value: "25 years, from build date" },
      { label: "Steering", value: "Right-hand drive allowed" },
      { label: "Import duty", value: "2.5% for passenger cars" },
      { label: "Key forms", value: "CBP 7501 · HS-7 · EPA 3520-1", mono: true },
    ],
    steps: [
      {
        title: "Check the age",
        body: "Count 25 years from the build month, not the year. A car built in June 2002 can come in from June 2027.",
      },
      {
        title: "Buy and pay the seller",
        body: "Agree the price, how you'll pay, and who books the shipping.",
      },
      {
        title: "Export from Japan",
        body: "The seller deregisters the car and gets the export certificate.",
      },
      {
        title: "Ship it",
        body: "Roll-on/roll-off (RoRo) is usually cheapest. A container costs more but protects the car.",
      },
      {
        title: "Clear customs",
        body: "File the entry with CBP, or have a customs broker do it. Pay duty when the car lands.",
      },
      {
        title: "Title and register",
        body: "Your state's DMV titles and registers it. Some states inspect it first.",
      },
    ],
    costs: [
      {
        label: "Export and port fees",
        body: "Paid in Japan: deregistration, port handling, inspection.",
      },
      {
        label: "Ocean shipping",
        body: "RoRo or container, to the port nearest you.",
      },
      { label: "Duty", body: "2.5% of the car's value for passenger cars." },
      {
        label: "Broker and port fees",
        body: "Customs broker, port charges and storage at your end.",
      },
    ],
    paperwork: [
      "Export certificate (from Japan)",
      "Bill of lading (from the shipper)",
      "Bill of sale or invoice",
      "CBP Form 7501 (entry summary)",
      "EPA Form 3520-1",
      "DOT Form HS-7",
    ],
    source: {
      name: "U.S. Customs and Border Protection",
      url: "https://www.cbp.gov",
    },
  },

  // ─── Canada ──────────────────────────────────────────────────────
  {
    code: "ca",
    intro:
      "Canada's age rule is shorter than the US one: at 15 years old, a car can come in without meeting Canada's safety standards for new cars. Here's the path from listing to plates.",
    facts: [
      { label: "Age rule", value: "15 years, from build date" },
      { label: "Steering", value: "Right-hand drive allowed" },
      { label: "Import duty", value: "6.1%, or less under CPTPP" },
      { label: "Key forms", value: "CBSA Form 1", mono: true },
    ],
    steps: [
      {
        title: "Check the age",
        body: "Count 15 years from the build month. A car built in March 2012 can come in from March 2027.",
      },
      {
        title: "Buy and pay the seller",
        body: "Agree the price, how you'll pay, and who books the shipping.",
      },
      {
        title: "Export from Japan",
        body: "The seller deregisters the car and gets the export certificate.",
      },
      { title: "Ship it", body: "RoRo or container, to the port nearest you." },
      {
        title: "Clear customs",
        body: "Declare the car with CBSA when it lands, or have a customs broker do it. Pay duty and tax then.",
      },
      {
        title: "Inspect and register",
        body: "Your province inspects the car. Once it passes, you register and insure it.",
      },
    ],
    costs: [
      {
        label: "Export and port fees",
        body: "Paid in Japan: deregistration, port handling, inspection.",
      },
      {
        label: "Ocean shipping",
        body: "RoRo or container, to the port nearest you.",
      },
      {
        label: "Duty",
        body: "6.1% of the car's value, unless it qualifies for a lower rate under Canada's trade deal with Japan (CPTPP).",
      },
      {
        label: "Tax",
        body: "GST, plus provincial sales tax or HST, depending on your province. Cars with air conditioning also pay a $100 excise tax.",
      },
      {
        label: "Inspection and registration",
        body: "The provincial safety inspection, any repairs it asks for, and plates.",
      },
    ],
    paperwork: [
      "Export certificate (from Japan)",
      "Bill of lading (from the shipper)",
      "Bill of sale or invoice",
      "Vehicle Import Form (CBSA Form 1), stamped when the car clears",
      "Provincial inspection certificate",
    ],
    source: {
      name: "Canada Border Services Agency",
      url: "https://www.cbsa-asfc.gc.ca",
    },
  },

  // ─── United Kingdom ──────────────────────────────────────────────
  {
    code: "uk",
    intro:
      "The UK has no age rule, and it drives on the left like Japan. Cars over 10 years old are the simplest: they skip the approval test and only need an MOT.",
    facts: [
      { label: "Age rule", value: "None. Over 10 years skips IVA" },
      { label: "Steering", value: "Right-hand drive, same as the UK" },
      { label: "Import duty", value: "10%, plus 20% VAT" },
      { label: "Key forms", value: "NOVA · V55/5", mono: true },
    ],
    steps: [
      {
        title: "Check the age",
        body: "Under 10 years old, the car needs an Individual Vehicle Approval (IVA) test before it can be registered. Over 10, it doesn't.",
      },
      {
        title: "Buy and pay the seller",
        body: "Agree the price, how you'll pay, and who books the shipping.",
      },
      {
        title: "Export from Japan",
        body: "The seller deregisters the car and gets the export certificate. Get it translated for DVLA.",
      },
      { title: "Ship it", body: "RoRo or container, to a UK port." },
      {
        title: "Tell HMRC and pay",
        body: "Notify HMRC through NOVA within 14 days of the car arriving, then pay the duty and VAT.",
      },
      {
        title: "MOT and register",
        body: "Get an MOT, then apply to DVLA to register the car and get UK plates.",
      },
    ],
    costs: [
      {
        label: "Export and port fees",
        body: "Paid in Japan: deregistration, port handling, inspection.",
      },
      { label: "Ocean shipping", body: "RoRo or container, to a UK port." },
      {
        label: "Import duty",
        body: "10% of the car's value plus shipping, unless it qualifies for a lower rate (the UK–Japan trade deal, or historic cars over 30 years old).",
      },
      {
        label: "VAT",
        body: "20% on the value, shipping and duty. Qualifying historic cars pay 5%.",
      },
      {
        label: "MOT and registration",
        body: "The MOT test and DVLA's first registration fee.",
      },
    ],
    paperwork: [
      "Export certificate, with an English translation",
      "Bill of lading (from the shipper)",
      "Bill of sale or invoice",
      "NOVA reference (from HMRC)",
      "Form V55/5 (DVLA registration for used imports)",
      "MOT certificate",
    ],
    source: {
      name: "GOV.UK: Importing vehicles into the UK",
      url: "https://www.gov.uk/importing-vehicles-into-the-uk",
    },
  },

  // ─── Australia ───────────────────────────────────────────────────
  {
    code: "au",
    intro:
      "Australia is the strictest of the five. Most JDM cars come in under the older-vehicle rule once they're 25 years old, and you need approval before the car leaves Japan.",
    facts: [
      { label: "Age rule", value: "25 years, from build date" },
      { label: "Steering", value: "Right-hand drive, same as Australia" },
      { label: "Import duty", value: "5%, or 0% under the Japan trade deal" },
      { label: "Key forms", value: "ROVER import approval", mono: true },
    ],
    steps: [
      {
        title: "Check the age",
        body: "The car must be 25 years old, counted from the build month, when you apply for import approval.",
      },
      {
        title: "Get import approval",
        body: "Apply through ROVER, the government's online system, before the car ships. A car that arrives without approval can be sent back.",
      },
      {
        title: "Buy and check for asbestos",
        body: "Australia bans asbestos. Older cars can have it in gaskets and brakes, so get the car tested or the parts replaced before it ships.",
      },
      {
        title: "Export and ship",
        body: "The seller deregisters the car. Have it cleaned inside and out: biosecurity checks for soil, seeds and insects on arrival.",
      },
      {
        title: "Clear customs",
        body: "Lodge the import declaration, or have a customs broker do it. Pay duty and GST, and the car is inspected.",
      },
      {
        title: "Register",
        body: "Your state checks the car is roadworthy, then registers it.",
      },
    ],
    costs: [
      {
        label: "Export and port fees",
        body: "Paid in Japan: deregistration, port handling, cleaning.",
      },
      {
        label: "Ocean shipping",
        body: "RoRo or container, to the port nearest you.",
      },
      {
        label: "Duty",
        body: "5% of the car's value, or 0% if it qualifies under Australia's trade deal with Japan.",
      },
      {
        label: "GST and luxury car tax",
        body: "10% GST. Luxury car tax applies on top above a set price.",
      },
      {
        label: "Checks and fees",
        body: "Asbestos testing, biosecurity inspection, the approval fee, broker and port charges.",
      },
    ],
    paperwork: [
      "Import approval (from ROVER)",
      "Export certificate (from Japan)",
      "Bill of lading (from the shipper)",
      "Bill of sale or invoice",
      "Asbestos test report or clearance",
    ],
    source: {
      name: "Department of Infrastructure: vehicle imports",
      url: "https://www.infrastructure.gov.au",
    },
  },

  // ─── Philippines ─────────────────────────────────────────────────
  {
    code: "ph",
    intro:
      "Most JDM cars can't come into the Philippines. Right-hand-drive cars can't be registered, and imports of used cars are restricted. Here's what that means before you spend anything.",
    facts: [
      { label: "Age rule", value: "None. Used imports restricted" },
      { label: "Steering", value: "Right-hand drive banned" },
      { label: "Import duty", value: "Only if an exception applies" },
      { label: "Exceptions", value: "Narrow, case by case" },
    ],
    steps: [
      {
        title: "Check the steering",
        body: "Nearly every JDM car is right-hand drive. RHD cars can't be registered or driven on public roads.",
      },
      {
        title: "Check for an exception",
        body: "The law has a few narrow exceptions. Ask the Bureau of Customs or a licensed customs broker, and get the answer in writing.",
      },
      {
        title: "Don't pay first",
        body: "Don't pay a seller or book shipping until you know the car is allowed. A car brought in against the rules can be seized.",
      },
    ],
    costs: [
      {
        label: "If an exception applies",
        body: "Customs duty, excise tax based on the car's price, and 12% VAT. Together they can add a large share of the car's value.",
      },
      {
        label: "Broker and port fees",
        body: "Customs broker, port charges and storage.",
      },
    ],
    paperwork: [
      "Written confirmation that your case is allowed",
      "Export certificate (from Japan)",
      "Bill of lading (from the shipper)",
      "Bill of sale or invoice",
    ],
    source: { name: "Bureau of Customs", url: "https://customs.gov.ph" },
  },
];

/** The guide for a country code, or undefined (the page turns that into a 404). */
export function getImportGuide(code: string): ImportGuide | undefined {
  return importGuides.find((guide) => guide.code === code);
}
