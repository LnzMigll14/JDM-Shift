<p align="center">
  <img src="brand/jdm-shift-mark-on-dark.svg" width="72" alt="JDM Shift logo: a six-speed shift gate with a yellow knob">
</p>

<h1 align="center">JDM Shift</h1>

<p align="center"><em>Your Ultimate JDM Haven</em></p>

<p align="center">
A marketplace for Japanese-market cars that shows first-time importers whether a car can come home, and what it will cost.
</p>

---

## About

Buying a car from Japan is confusing the first time: auction grades, chassis codes, export certificates, and import rules that change from country to country. JDM Shift puts the car, the import rules and the seller's credentials on one page.

- **Can it come home?** Every listing shows whether the car can be imported to the buyer's country (US, Canada, UK, Australia, Philippines to start), and why.
- **What will it really cost?** An estimate of the landed cost: price, export fees, shipping, duty and tax.
- **Who's selling?** Every seller, business or private owner, is verified before their first listing goes live.
- **What does the auction sheet say?** Every listing needs an auction sheet or inspection report, explained in plain English.

JDM Shift is a marketplace. Cars are listed and sold by independent sellers in Japan.

## Status

🚧 **In development.** Design is done and the project is set up; the app itself is being built now.

| Phase | What | Status |
|---|---|---|
| 0 | Design & prototype | ✅ Done |
| 1 | Browse MVP: home, browse, car detail, import guides, eligibility engine | 🔨 In progress |
| 2 | Marketplace: seller sign-up and verification, listings, messages, moderation | Planned |
| 3 | Full landed-cost estimates, saved-search alerts, search at scale | Planned |

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com), with design tokens in `src/styles/` |
| Database | PostgreSQL on [Supabase](https://supabase.com), [Drizzle ORM](https://orm.drizzle.team) |
| Auth | Supabase Auth |
| Email | [Resend](https://resend.com) |
| Validation | [Zod](https://zod.dev) |
| Testing | [Vitest](https://vitest.dev) (unit) · [Playwright](https://playwright.dev) (end-to-end) |

## Getting started

**You'll need:** Node.js 20 or newer, and npm.

```bash
git clone https://github.com/LnzMigll14/JDM-Shift.git
cd JDM-Shift
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev
```

Open <http://localhost:3000>.

To run the browser tests, download Playwright's browser once:

```bash
npx playwright install chromium
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Build and run for production |
| `npm run lint` | Check code with ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run browser tests (Playwright) |
| `npm run db:generate` | Create a database migration from the schema |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Browse the database in Drizzle Studio |

### Environment variables

See [`.env.example`](.env.example) for the full list: database URL, Supabase keys, Resend key, exchange-rate API key and cron secret. Never commit `.env.local`.

## Project structure

```
src/
├── app/
│   ├── (public)/      Home, browse cars, car detail, import guides, glossary, seller pages
│   ├── (auth)/        Sign in
│   ├── (account)/     Saved cars, inbox, settings
│   ├── seller/        Seller sign-up, verification, listings, inbox
│   ├── admin/         Moderation: verification queue, reports, import rules
│   └── api/           Scheduled jobs and webhooks
├── components/        Layout, listing cards, verdict badges, forms, UI pieces
├── lib/
│   ├── eligibility/   "Can it come home?" engine
│   ├── cost/          Landed-cost estimator
│   ├── db/            Drizzle schema and queries
│   ├── auth/          Sessions and roles
│   └── email/         Email templates
└── styles/            Tailwind theme: colours, type, spacing, motion
supabase/              Migrations and seed data
tests/e2e/             Playwright tests
brand/                 Logo files
docs/                  Architecture overview
```

## Design

The look is called **"The Night Garage"**: a near-black page where the cars are the brightest thing on screen, with one accent colour, **Kei Plate Yellow** (`#F4C430`), after the yellow plates on Japanese kei cars.

- **Type:** Archivo at expanded width for headlines (like the badges on the cars), Archivo for body text, IBM Plex Mono for car data, IBM Plex Sans JP for Japanese terms.
- **Design system:** [`DESIGN.md`](DESIGN.md) has every colour, font, spacing step and component rule.
- **Product:** [`PRODUCT.md`](PRODUCT.md) covers who it's for, what's decided and what's still open.
- **Architecture:** [`docs/architecture.html`](docs/architecture.html) has the system map, data model and routes (open it in a browser).

Car images in `public/cars/` are AI-generated placeholders for illustration only.

## License

Not yet chosen. All rights reserved until a license is added.
