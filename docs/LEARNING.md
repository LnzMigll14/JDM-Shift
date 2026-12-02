# JDM Shift: code guide

A learning companion for the code in this repo. It explains how the pieces fit, the patterns each file uses, and the mistakes worth not repeating. Read it alongside the files; every file also has comments.

---

## 1. How a page gets on screen

```
src/app/layout.tsx          ← wraps EVERY page: fonts, globals.css, <SiteHeader />
└── src/app/(public)/page.tsx   ← the "/" page: owns the one <main>
    └── <Hero />                ← src/components/home/Hero.tsx
        └── <HeroSearch />      ← src/components/home/HeroSearch.tsx (runs in the browser)
```

- **Folders in `src/app/` become URLs.** A `page.tsx` file is what renders at that URL.
- **`(public)` in brackets is a route group.** It organises files without adding to the URL, so `(public)/page.tsx` is `/`, not `/public`.
- **`layout.tsx`** is the frame around every page. Only put things there that every page needs.

| File | URL |
|---|---|
| `src/app/(public)/page.tsx` | `/` |
| `src/app/(public)/cars/page.tsx` | `/cars` (to build) |
| `src/app/(public)/cars/[slug]/page.tsx` | `/cars/1999-nissan-skyline-gt-r` (to build; `[slug]` is a placeholder for any value) |

---

## 2. The files so far

| File | What it is | Server or client |
|---|---|---|
| `src/app/layout.tsx` | Root layout: loads fonts, CSS, puts the header on every page | Server |
| `src/app/(public)/page.tsx` | Home page | Server |
| `src/components/layout/Logo.tsx` | Shift-gate mark + "JDM SHIFT", links home | Server |
| `src/components/layout/SiteHeader.tsx` | Logo, nav, Sign in; floats over the hero on `/` | **Client** (uses `usePathname`) |
| `src/components/home/Hero.tsx` | Photo, gradients, headline, intro | Server |
| `src/components/home/HeroSearch.tsx` | Search bar, Shipping to picker, fact line | **Client** (uses `useState`, `onClick`) |
| `src/lib/destinations.ts` | The five countries and their facts | Data (no UI) |
| `src/lib/ui.ts` | Shared class strings (`focusRing`, `quickTransition`) | Helpers |
| `src/styles/theme.css` | Colours, corners, spacing, widths, motion as Tailwind tokens | CSS |
| `src/styles/typography.css` | Fonts and type sizes as Tailwind tokens | CSS |

---

## 3. Patterns used (and where to see them)

### A component is a function that returns markup
```tsx
export function Hero() {
  return (
    <section>…</section>
  );
}
```
Three must-haves: `export` (so other files can import it), a **capitalised** name, and `return ( … );`.
See: every file in `src/components`.

### Named exports for components, default exports for Next.js files
- Components: `export function Logo()` → `import { Logo } from "…"`.
- Next.js files (`page.tsx`, `layout.tsx`): `export default function …`, because Next looks for the default.

### Props: passing values into a component
```tsx
export function Logo({ size = 30 }: LogoProps) { … }
<Logo size={34} />
```
`size = 30` is the default when nothing is passed. See: `Logo.tsx`.

### Lists with `.map()` and `key`
```tsx
{links.map((link) => (
  <Link key={link.href} href={link.href}>{link.label}</Link>
))}
```
Every item made in a loop needs a unique `key`. See: `SiteHeader.tsx`, `HeroSearch.tsx`.

### State with `useState`
```tsx
const [dest, setDest] = useState<Destination["code"]>(defaultDestination);
<button onClick={() => setDest(d.code)}>…</button>
```
Calling `setDest` stores a new value and React redraws everything that reads `dest`. Write `onClick={() => setDest(x)}` (a function to run *later*), never `onClick={setDest(x)}` (runs *immediately*). See: `HeroSearch.tsx`.

### Server vs client components
- **Server (default):** runs on the server only, sends plain HTML. Use it whenever you can.
- **Client (`"use client"` on line 1):** also runs in the browser. Needed for state, click handlers, and browser hooks like `usePathname`.
- Keep client components **small and low in the tree**: `Hero` is a server component that contains the small client `HeroSearch`.

### Picking classes with a condition
```tsx
className={`${pillBase} ${d.code === dest ? pillOn : pillOff}`}
```
`condition ? a : b` means "if true use a, otherwise b". Keep the class strings **whole** (`"text-kei-plate-yellow"`), never build them from pieces (`"text-" + colour`): Tailwind only creates classes it can find written out in full.

### Forms without JavaScript
```tsx
<form action="/cars">
  <input name="q" />
  <input type="hidden" name="to" value={dest} />
</form>
```
Submitting builds the URL `/cars?q=…&to=…` by itself. See: `HeroSearch.tsx`.

### Layering with `relative` and `absolute`
- `relative` on a parent makes it the reference point.
- `absolute inset-0` on a child stretches it over the whole parent.
- `isolate` on the parent keeps negative `z-index` layers inside it.
See: `Hero.tsx` (photo → gradients → content).

### Sharing code instead of copying it
The focus style was copied into two files; it now lives once in `src/lib/ui.ts` and both import it. If the same string or logic appears twice, give it one home.

`ui.ts` also holds the three class strings every section repeated:

| Name | Classes | Use it for |
|---|---|---|
| `pageColumn` | `mx-auto w-full max-w-page px-md sm:px-lg` | The centred column of every section and the header |
| `sectionY` | `py-xl md:py-section` | Space above and below a section |
| `sectionTitle` | display font, expanded, uppercase, `text-headline`, `text-balance` | Every section `<h2>` |

Combine them with a template string: ``className={`${pageColumn} ${sectionY} flex flex-col gap-10`}``.

### Responsive layout: design for the phone first
Tailwind classes with no prefix apply at **every** width; `sm:` / `md:` / `lg:` add changes from that width **up**. So write the phone version first, then add what changes on bigger screens.

| Breakpoint | From | What changes on the home page |
|---|---|---|
| (none) | 0px | 20px side gutters, 56px section padding, everything in one column |
| `sm:` | 640px | 32px gutters, 2-column cards and steps |
| `md:` | 768px | 104px section padding, 2-column glossary |
| `lg:` | 1024px | Desktop nav links, 4-column cards and steps, seller card side by side, glossary intro beside the list |

Patterns used:
- **Pick the breakpoint by the content, not the device.** The header's four links wrapped onto two lines at 800px, so the desktop nav now starts at `lg:` instead of `md:`.
- **`grow sm:grow-0`**: a button that wraps under an input on phones fills the row there, and goes back to its own width when both fit (`HeroSearch.tsx`).
- **`order-1` / `order-2`** change the visual order only; screen readers still follow the code order (`SellerCta.tsx`).
- **`flex-1` + `mt-auto`**: pins the last row of a card to the bottom, so prices line up across cards even when a name wraps (`ListingCard.tsx`).

### Type that sits well
- **`text-balance`** on headings evens out the lines, so a heading never ends with one lonely word. It replaced the `<br />` in "Words you'll meet", which only looked right at one screen width.
- **`text-pretty`** on paragraphs stops a single short word sitting alone on the last line.
- **`items-baseline`** lines up text of different sizes on the same baseline (the "View all cars" link beside the big heading). `items-end` lines up the bottoms of their boxes instead, which looks slightly off.
- **Line height**: uppercase headlines use 1.05, a little more than 1, because on phones they wrap to 3–5 lines.

### Accessibility basics used here
| What | Why | Where |
|---|---|---|
| One `<main>` per page | Screen readers jump to it | `page.tsx` |
| `aria-label` on icon-only or short links | Says what it is | `Logo.tsx`, pills |
| `aria-pressed` on toggle buttons | Says which is on | `HeroSearch.tsx` |
| `aria-current="page"` | Says which nav link is the current page | `SiteHeader.tsx` |
| `alt=""` on decorative images | Screen readers skip them | `Hero.tsx` |
| `sr-only` label | Visible to screen readers, hidden on screen | `HeroSearch.tsx` |
| `focusRing` | Keyboard users can see where they are | everywhere |

---

## 4. Tailwind with the JDM Shift tokens

Tokens live in `src/styles/theme.css` and `src/styles/typography.css`. A token variable becomes a class by **dropping its prefix**:

| Token in CSS | Class |
|---|---|
| `--color-kei-plate-yellow` | `bg-kei-plate-yellow`, `text-kei-plate-yellow`, `border-kei-plate-yellow` |
| `--radius-field` | `rounded-field` |
| `--spacing-md` | `p-md`, `gap-md`, `mt-md` |
| `--text-headline` | `text-headline` |
| `--container-page` | `max-w-page` |
| `--ease-out-strong` | `ease-out-strong` |

Other syntax used:
- **Opacity:** `bg-panel/70`, `border-white/10` (the number after `/` is the opacity %).
- **Arbitrary values:** `max-w-[44ch]`, `text-[15px]`, `object-[30%_62%]` (number before unit; `_` stands for a space).
- **States:** `hover:`, `active:`, `focus-visible:`, `focus-within:`, `motion-safe:`.
- **Pseudo-elements and stacking:** `after:`, `hover:after:…`.
- **Breakpoints:** `md:text-left` = "from 768px wide and up".
- **Gradients (v4 names):** `bg-linear-to-r from-… via-… to-…`, with optional stop positions `from-25% via-45% to-75%`.

**If a class seems to do nothing:** check it exists. Theme classes must match a token in `theme.css`/`typography.css`; Tailwind classes must exist in Tailwind (`text-md` doesn't; it's `text-base`). Tailwind never errors on unknown classes, it just skips them.

---

## 5. Mistakes made so far, and the fix

| Mistake | What you see | Fix |
|---|---|---|
| Markup with no function around it | `File '…' is not a module` | Wrap in `export function Name() { return ( … ); }` |
| Function with no `return` | `'() => void' is not a valid JSX element type` | Add `return ( … );` |
| Importing a name the file doesn't export | `Cannot find name 'Destination'` / `has no exported member` | Add it to the `import { … }` list; check spelling and capitals |
| `.map()` with only a comment inside | `Expression expected` | Return real JSX from the arrow function |
| Class for a colour that isn't in the theme (`text-kei-plate-gray`) | Nothing happens | Use a token from `theme.css` |
| `hover:text--color-…` | Nothing happens | Drop the `--color-` prefix: `hover:text-kei-plate-yellow` |
| `max-w-[ch44]` | Nothing happens | Number first: `max-w-[44ch]` |
| `justify-between` with three children | Middle item floats in the centre | Give the item that should grow `flex-1` |
| Two `<main>`s (page and Hero) | Confusing for screen readers | Pages own `<main>`, sections use `<section>` |
| Misspelled file name (`desitnations.ts`) | Import can't find it | Check spelling; let the editor autocomplete imports |
| Folder named `Home` | Works on Windows, breaks on Linux servers | Keep folder names lowercase |
| `grid-max-w-page` (hyphen instead of space) | Card loses its grid and width; photo disappears | Classes are separated by spaces: `grid max-w-page` |
| `gap-12px` | No gap at all | Tailwind's scale has no units: `gap-12` (48px) or `gap-[12px]` |
| `text-garage-white` | Text keeps its old colour | The token is `headlight-white` (`garage-black` is the background) |
| `<br />` to break a heading | Looks right at one width, odd at others | `text-balance` |

---

## 6. Checking your work

Run these before every commit:
```bash
npx tsc --noEmit   # type errors (no output = good)
npx eslint src     # code problems and unused variables
npm run dev        # then look at http://localhost:3000
```
Read the error's file and line number first: `HeroSearch.tsx(8,36)` means line 8, character 36.

---

## 7. What's next

1. **Home page sections:** `ImportSteps`, `JustListed`, Glossary preview, `SellerBand`, then `SiteFooter` in the layout.
2. **Eligibility engine** in `src/lib/eligibility/`: types first, tests first (`npm test`), then the function.
3. **Sample listings** as a TypeScript file, using the images in `public/cars/`.
4. **Browse (`/cars`) and Car detail (`/cars/[slug]`)**, reading `?q=` and `?to=` from the URL with `getDestination()`.

References: the design canvas (Home, Browse, Car detail screens), `DESIGN.md` for every colour and rule, `docs/architecture.html` for the big picture.
