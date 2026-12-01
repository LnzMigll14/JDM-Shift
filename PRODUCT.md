# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(Inferred: a marketplace reached from any device; mobile web stays `web`. Revisit only if native apps are planned.)

## Stack

Delegated: the user asked for a recommendation. Chosen for an open, worldwide marketplace that needs accounts, listings, search, messaging and, later, payments:

- **Next.js (App Router) + TypeScript**: server-rendered, indexable listing pages (SEO matters for car searches) and one codebase for the buyer site, seller dashboard and admin.
- **PostgreSQL** (managed, e.g. Supabase or Neon) with a typed ORM (Drizzle or Prisma): listings, sellers, inquiries and orders are relational data.
- **Auth** with buyer and seller roles (Supabase Auth or Auth.js).
- **Object storage + image CDN** for listing photos and auction sheets.
- **Search**: Postgres full-text and filters first; a dedicated engine (Meilisearch/Typesense) only once inventory size demands it.
- **Payments** (later, undecided): Stripe Connect is the usual fit for marketplace payouts; escrow or deposit handling is an open product decision.
- **Hosting**: Vercel for the app, managed Postgres alongside.

Not yet scaffolded; adjust when the first surface is built.

## Users

Primary: **first-time importers**, anywhere in the world. They want a specific Japanese-domestic-market car but find importing confusing and risky. They need to know whether a car is legal to import into their country, what it will really cost landed, and whether the seller can be trusted.

Secondary (confirmed as a marketplace role, not yet designed for): **third-party sellers**, i.e. importers and dealers who list JDM cars and respond to buyers.

## Product Purpose

JDM Shift is an open marketplace for Japanese-domestic-market cars, sold across borders. Third-party sellers list cars; buyers worldwide find them and buy them with the import process made understandable. Success means a first-time importer can go from "I want this car" to a confident purchase without needing insider knowledge.

## Positioning

A marketplace built around the first-time importer: the listing, the import path and the seller's trustworthiness are presented together, so the buyer doesn't have to piece them together from forums, auction houses and freight quotes. (The exact mechanism, e.g. eligibility checks, landed-cost estimates or seller verification, is still to be confirmed. See Capabilities.)

## Operating Context

- Cars originate in Japan (auctions, dealers, exporters); buyers are in any country, so eligibility rules (such as the US 25-year rule, Australia's SEVS/RAWS) and currencies vary by destination.
- JDM vocabulary the audience will meet: auction grades, auction sheets, chassis codes, RHD, shaken, export certificates, landed cost.
- Buyers research for a long time before committing; trust and clarity matter more than speed.

## Capabilities and Constraints

Confirmed:
- Open marketplace: cars are listed by third-party sellers, not by JDM Shift.
- Worldwide buyers.
- **Two kinds of seller (decided 2026-11-30):** businesses in Japan (dealers, exporters) and private owners in Japan.
- **Every seller is verified before any listing goes live (decided 2026-11-30).** No unverified seller can publish.
  - Businesses pass three checks: business registration in Japan (including the secondhand dealer licence, 古物商許可, where it applies), the owner's identity, and an export track record (e.g. export certificates or shipping records for recent cars).
  - Private owners pass an identity check, plus proof of ownership for each car they list: the car's registration certificate (車検証) in their name.
- **Every listing needs an auction sheet or an inspection report (decided 2026-11-30).** JDM Shift checks that one is attached; it does not vouch for its accuracy.

Still to define for verification: who performs the checks (staff, an ID-verification provider, or both), how long approval takes, how often sellers are re-checked, what happens when a check lapses, and exactly what the "verified" label promises buyers. Copy must say what was checked, never imply JDM Shift inspected or guarantees the car.

Undecided (do not assume in design or copy):
- Whether JDM Shift handles payment, escrow, deposits, or only connects buyers and sellers.
- Whether shipping, compliance or paperwork is offered as a service or only explained.
- Destination-eligibility checks and landed-cost estimates: desired or not, and how precise.
- Fees and business model.

## Brand Commitments

Name: **JDM Shift**.

**Logo (chosen 2026-11-30): the shift-gate mark.** A six-speed H-pattern shift gate drawn in round-capped strokes, with the gear knob as a saffron-yellow dot in fifth gear, beside the wordmark **JDM SHIFT** in slanted Saira Condensed ExtraBold capitals. Files are in `brand/`: `jdm-shift-mark-on-dark.svg`, `jdm-shift-mark-on-light.svg`, `favicon.svg` and `jdm-shift-lockup-on-dark.svg`. The lockup's wordmark is still live text; convert it to outlines before using it outside the website. A trademark check on the mark has not been done yet.

Tagline **"Your Ultimate JDM Haven"** in spaced capitals, flanked by horizontal rules, stays.

Earlier logo, kept as a brand illustration rather than the logo: a white line drawing of a modified JDM sports coupe (three-quarter front view, rear wing, aftermarket wheels) over a stencil-style wordmark, shared in chat but **not yet in the repo**. It can appear large (site art, merchandise) but no longer stands for the brand at small sizes.

Treat the shift-gate logo and the tagline as binding. How strongly the voice leans enthusiast vs. reassuring guide is not yet decided.

## Evidence on Hand

None yet: no listings, sellers, testimonials, partner logos, sales figures or press. Do not fabricate inventory counts, reviews, "trusted by" claims, verification badges or pricing.

## Product Principles

1. **Make the import path legible.** Every listing should answer "can I bring this home, and what will it take?" for a newcomer, in plain words, with the jargon explained, not hidden.
2. **Trust is earned with facts.** Show seller and vehicle evidence (photos, auction sheets, history) rather than reassurance copy.
3. **Destination-aware by default.** The buyer's country changes eligibility, cost and currency; the product should account for it rather than assume one market.
4. **Never overstate what JDM Shift guarantees.** It's a marketplace of third-party sellers; copy must not imply inspection, escrow or legal guarantees the product doesn't provide.
