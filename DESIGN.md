---
name: JDM Shift
description: A marketplace for Japanese-market cars that shows first-time importers whether a car can come home, and what it will cost.
colors:
  kei-plate-yellow: "#F4C430"
  kei-plate-yellow-lit: "#FFD65C"
  kei-plate-yellow-on-light: "#E0A800"
  garage-black: "#0B0B0C"
  bay-floor: "#0F0F11"
  panel: "#141416"
  photo-well: "#151518"
  chip: "#1C1C20"
  hairline: "#26262A"
  field-edge: "#2E2E33"
  ghost-edge: "#3A3A40"
  hover-edge: "#45454B"
  headlight-white: "#F4F4F2"
  body-grey: "#C9C9CE"
  muted-grey: "#A6A6AD"
  fine-print-grey: "#8E8E95"
  auction-paper: "#EDEBE4"
  auction-ink: "#1A1A1C"
  stop-red-ground: "#2A1416"
  stop-red-edge: "#7A2E33"
  stop-red-text: "#FFC2C6"
typography:
  display:
    fontFamily: "Archivo, IBM Plex Sans JP, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 64px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, IBM Plex Sans JP, sans-serif"
    fontSize: "clamp(24px, 2.8vw, 38px)"
    fontWeight: 700
    lineHeight: 1
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, IBM Plex Sans JP, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Archivo, IBM Plex Sans JP, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, IBM Plex Sans JP, monospace"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.04em"
  wordmark:
    fontFamily: "Archivo, sans-serif"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0em"
    fontVariation: "'wdth' 125"
rounded:
  field: "10px"
  button: "12px"
  card: "16px"
  panel: "18px"
  frame: "22px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "56px"
  section: "104px"
components:
  button-primary:
    backgroundColor: "{colors.kei-plate-yellow}"
    textColor: "{colors.garage-black}"
    rounded: "{rounded.button}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.kei-plate-yellow-lit}"
    textColor: "{colors.garage-black}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.headlight-white}"
    rounded: "{rounded.button}"
    padding: "0 26px"
    height: "52px"
  pill-country:
    backgroundColor: "transparent"
    textColor: "{colors.headlight-white}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  pill-country-selected:
    backgroundColor: "{colors.headlight-white}"
    textColor: "{colors.garage-black}"
    rounded: "{rounded.pill}"
  badge-can-import:
    backgroundColor: "{colors.kei-plate-yellow}"
    textColor: "{colors.garage-black}"
    rounded: "{rounded.pill}"
    padding: "5px 9px"
  badge-cant-import:
    backgroundColor: "{colors.stop-red-ground}"
    textColor: "{colors.stop-red-text}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  input-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.headlight-white}"
    rounded: "{rounded.field}"
    padding: "0 14px"
    height: "52px"
  card-listing:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.headlight-white}"
    rounded: "{rounded.card}"
    padding: "18px"
---

# Design System: JDM Shift

## Overview

**Creative North Star: "The Night Garage"**

JDM Shift looks like a car park after hours: a near-black ground, the cars lit as the brightest things on screen, and everything else stepping back into the dark. Interface chrome is thin hairlines and quiet greys; the only colour that speaks is Kei Plate Yellow, the yellow of a Japanese kei-car number plate, and it speaks only where a decision or a verdict lives.

Type is split into two voices from one family. Wide, extended, uppercase Archivo headlines echo the badges on the cars; Archivo at normal width does the explaining, because the main reader is a first-time importer who needs to understand, not be impressed. Data the car world uses (chassis codes, auction grades, mileage) is set in IBM Plex Mono so it reads as a spec sheet, with IBM Plex Sans JP for the Japanese terms.

Interaction is precise and tactile, like a good short-shifter: buttons give under the press, cards lift two pixels, underlines draw in. Motion is quick, ease-out, and almost always tied to something the person did. The one exception is the hero, which enters once on load.

**Key Characteristics:**
- Near-black ground with tonal panels, not shadows.
- One accent, Kei Plate Yellow, used for actions and positive import verdicts only.
- Wide, badge-like uppercase display type over the same family at normal width; IBM Plex Mono for car data.
- Real car imagery at night or dusk, never decorative illustration.
- Quick, interruptible motion (160–300 ms, strong ease-out); a single choreographed hero entrance.

## Colors

A night palette: near-black grounds in tiny tonal steps, cool greys for text, one warm yellow, and a red that only appears to say no.

### Primary
- **Kei Plate Yellow** (`kei-plate-yellow`): the main action button ("Find cars I can import", "Message the seller"), "Can import" badges, the logo's gear-knob dot, the eyebrow labels, step numbers and the hero's last headline line. Hover lifts to **Kei Plate Yellow, Lit** (`kei-plate-yellow-lit`). On light backgrounds use **Kei Plate Yellow, Deep** (`kei-plate-yellow-on-light`) so it holds contrast.

### Neutral
- **Garage Black** (`garage-black`): the page ground everywhere, and the text colour on yellow and white fills.
- **Bay Floor** (`bay-floor`): one step up; alternating full-width sections (the import path) sit on it to separate rhythm without borders.
- **Panel** (`panel`): cards, the filter sidebar, the price aside, the search bar.
- **Photo Well** (`photo-well`): the colour behind every image frame while it loads.
- **Chip** (`chip`): removable filter chips.
- **Hairline** (`hairline`): card borders and dividers inside panels. Header and section dividers use a slightly darker `#222226`.
- **Field Edge** (`field-edge`) and **Ghost Edge** (`ghost-edge`): input borders and ghost-button borders. **Hover Edge** (`hover-edge`) is the card border on hover.
- **Headlight White** (`headlight-white`): headings, primary text, selected pills.
- **Body Grey** (`body-grey`), **Muted Grey** (`muted-grey`), **Fine-print Grey** (`fine-print-grey`): long text, secondary labels, and disclaimers and credits respectively. Fine-print Grey is the floor; nothing lighter-weight goes darker than it.

### Tertiary
- **Auction Paper** (`auction-paper`) with **Auction Ink** (`auction-ink`): only for the rendered auction sheet, so it reads as a physical document lying on the dark page.
- **Stop Red** (`stop-red-ground`, `stop-red-edge`, `stop-red-text`): the "Can't import" verdict, and form-field errors (Stop Red text and a 1.5px Stop Red text-coloured border on the field). Never decoration, never a button.

### Named Rules
**The One Plate Rule.** Kei Plate Yellow marks what to do next or a positive verdict, and nothing else. If two yellow buttons appear on one screen, one of them is wrong.

**The No Wash Rule.** Grounds are flat. The only gradients allowed are legibility scrims over a photograph and the hero's one-time light sweep.

## Typography

**Display Font:** Archivo at expanded width (`font-stretch: 125%`, ExtraBold), with sans-serif fallback
**Body Font:** Archivo at normal width (with system-ui, sans-serif)
**Label/Mono Font:** IBM Plex Mono
**Japanese:** IBM Plex Sans JP, second in every stack so Japanese terms (車検証, 古物商許可, auction-sheet labels) render in a matched face

**Character: "Badge & Spec Sheet."** Headlines are set wide and extended, like the badges and tuner decals on JDM cars, not condensed like generic motorsport. Body copy is the same family at normal width, so display and text read as one system. Car data is set in an engineered mono with a matching Japanese companion.

### Hierarchy
- **Display** (800, expanded, clamp(34px, 4.4vw, 64px), line-height 1, uppercase): the hero headline only. 32px on phones. Hero lines are set by hand so each fits its 700px column.
- **Headline** (700–800, expanded, roughly 24–48px, line-height 1, uppercase): section titles and car names. Wide faces need about 60% of the size a condensed face would use for the same width.
- **Title** (Archivo 600, 22px; 17–18px on cards): step titles, card car names, panel headings.
- **Body** (Archivo 400, 16px, line-height 1.6; 18–19px for hero lead): explanations, verdict reasons. Keep lines under ~70 characters.
- **Label** (IBM Plex Mono 500, 11–13px): step numbers, chassis codes, auction grades, mileage rows, state labels.
- **Wordmark** (Archivo Black, expanded, skewed -8°): "JDM SHIFT" beside the shift-gate mark. Never re-set in another face.

### Named Rules
**The Spec Sheet Rule.** Anything a seller in Japan would write on a sheet (chassis code, grade, year, km) is set in IBM Plex Mono. Anything that explains it is set in Archivo.

**The Badge Rule.** Display type is always expanded, never condensed. If a headline doesn't fit, shorten the words or lower the size; don't switch to a narrower width.

## Layout

A single centred container, max 1280px wide (1360px on the browse page), with 32px side padding on desktop and 20px on phones. Sections breathe at 104px vertical padding on desktop, 48–56px on phones. Groups are flex rows that wrap or auto-fill grids (`minmax(270px, 1fr)` for listing cards), so every desktop layout collapses to one column at phone width without separate rules.

The browse page is a sidebar-plus-results row: filters at ~260px, results taking the rest, stacking under 840px. Phones swap the sidebar for a pinned "Filters" + sort bar and a swipeable row of active-filter chips.

The hero is the exception to the container: the car photograph runs full bleed behind the header and copy (880px tall on desktop, the full first screen on phones), with text held to a 620px column on the left.

## Elevation & Depth

Flat. There are no drop shadows anywhere. Depth comes from three things: tonal steps between Garage Black, Bay Floor and Panel; one-pixel hairlines; and photographs, which are the only truly "lit" surfaces. Overlays on photographs (the hero search bar, the photo counter) use a translucent Garage Black with a light backdrop blur.

### Named Rules
**The Lit Car Rule.** The brightest thing on any screen is a car or the one yellow action. If a UI surface competes with the photograph, darken the surface.

## Shapes

Softly rounded rectangles, getting rounder as things get bigger: inputs at 10px, buttons at 12px, cards at 16px, panels at 18px, hero and feature frames at 22px. Choice controls (country pills, verdict badges, filter chips) are full pills. Photographs are always clipped to their frame's radius and fill it with `object-fit: cover`.

The logo's shift-gate mark (round-capped strokes, one dot) is the only recurring geometric motif. Don't turn it into a pattern or background.

## Components

### Buttons
Precise and tactile: they give under the press and never bounce.
- **Shape:** gently rounded (`rounded.button`), 52px tall for main actions, 44px minimum everywhere.
- **Primary:** Kei Plate Yellow fill, Garage Black text, Archivo 600 16px. One per view.
- **Ghost:** transparent with a Ghost Edge border and white text; border brightens to white on hover.
- **Press:** every pressable element scales to 0.97 on `:active` over 160ms `cubic-bezier(.23,1,.32,1)`.
- **Hover:** only on devices with a fine pointer (`@media (hover:hover) and (pointer:fine)`).

### Chips
- **Country pills:** 40–44px pills; unselected are transparent with a light edge, selected invert to Headlight White with Garage Black text. They carry `aria-pressed`.
- **Filter chips:** Chip fill, Field Edge border, 13px text, with a small "×" icon and a "Remove filter: …" label.

### Verdict badges
The product's signature: every listing says whether the car can come home.
- **Can import:** Kei Plate Yellow pill, Garage Black 12px semibold.
- **Eligible later / Check first:** transparent pill with a dashed grey border.
- **Can't import:** Stop Red ground, edge and text.
- The detailed verdict panel adds the reason in plain English and a "Guidance only" line; switching country fades the new verdict in (200ms, `@starting-style`).

### Cards / Containers
- **Corner Style:** `rounded.card` for listing cards, `rounded.panel` for sidebars and asides.
- **Background:** Panel on Garage Black.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** one-pixel Hairline; Hover Edge on hover.
- **Internal Padding:** 18–24px.
- **Listing card:** 4:3 photo, mono meta row (year · chassis · grade), car name, km · transmission · city, then a price row with the verdict badge. On hover it lifts 2px and the photo zooms to 1.03 inside its frame.

### Inputs / Fields
- **Style:** Panel or Garage Black fill, Field Edge border, `rounded.field`, 48–52px tall, 16px text (prevents zoom on phones). Labels are visible, 13px Muted Grey, above the field, except the hero search, which uses a visually hidden label.
- **Focus:** a 2px Kei Plate Yellow outline with 2px offset on every focusable element.

### Navigation
- **Desktop:** logo lockup at left, Archivo 500 15px links, ghost "Sign in" at right; link hover turns Kei Plate Yellow.
- **Phone:** logo, a shipping-country chip showing the selected country, and a menu button. Detail pages swap the logo for a back button.
- **Text links:** a muted underline that draws in yellow on hover (220ms).

### Auction sheet
A paper-coloured card rendered in HTML (grade, interior, chassis, body map) with a plain-English summary beside it. It's the one light surface in the system, so it reads as an original document.

## Do's and Don'ts

### Do:
- **Do** keep Kei Plate Yellow to the one main action and positive verdicts on each screen (The One Plate Rule).
- **Do** set chassis codes, grades, years and mileage in IBM Plex Mono (The Spec Sheet Rule).
- **Do** use night or dusk car photography in 4:3 frames on the Photo Well colour, with no captions on images.
- **Do** give every pressable element a 0.97 press scale and gate hover effects behind fine pointers.
- **Do** keep UI motion between 160 and 300ms with `cubic-bezier(.23,1,.32,1)`; let only the hero entrance run longer (up to 1.8s), once.
- **Do** respect reduced motion: keep fades, remove movement.

### Don't:
- **Don't** add drop shadows or gradient backgrounds; depth is tonal (The No Wash Rule).
- **Don't** use Stop Red for anything except a "Can't import" verdict or a form-field error.
- **Don't** put a small label above a heading (an eyebrow); the heading carries itself.
- **Do** keep emails on a light body (#F4F4F2) with the Garage Black header bar and a Kei Plate Yellow button; many mail apps force light backgrounds.
- **Don't** put more than one yellow button on a screen.
- **Don't** animate on scroll, loop animations, or use carousels and timed slides.
- **Don't** use the Rising Sun rays or other loaded national emblems as decoration.
- **Don't** imply inspection, escrow or verification with badges or icons; verdicts are guidance, and the UI says so.
