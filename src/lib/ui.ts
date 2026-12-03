/**
 * Small class-string helpers shared by components.
 *
 * Why this file exists: the same classes were copied into every section (the page column,
 * section padding, the headline style). Keeping them here means one change updates them all.
 */

/** Yellow ring shown when someone moves through the page with the keyboard (Tab). */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kei-plate-yellow";

/** The quick, smooth timing every interface transition uses (DESIGN.md › Motion). */
export const quickTransition = "duration-150 ease-out-strong";

/**
 * The centred page column every section and the header sit in.
 * Side padding: 20px on phones (px-md), 32px from 640px up (sm:px-lg), so the edges of
 * the logo, headings and cards all line up at every screen width.
 */
export const pageColumn = "mx-auto w-full max-w-page px-md sm:px-lg";

/** Space above and below a section: 56px on phones (py-xl), 104px from 768px up (md:py-section). */
export const sectionY = "py-xl md:py-section";

/**
 * Section headline (h2). The Badge Rule: display font, expanded, uppercase.
 * text-balance evens out the line lengths, so a heading never ends with one lonely word.
 */
export const sectionTitle =
  "font-display font-stretch-125% font-extrabold text-headline uppercase text-balance";

/** Smaller heading for blocks inside a page, like "The car" or "Auction sheet" on the car page. */
export const blockTitle =
  "font-display font-stretch-125% font-extrabold text-title uppercase text-balance";

/** Ghost button: outline only, border brightens on hover. For secondary actions. */
export const ghostButton = `inline-flex min-h-12 items-center justify-center rounded-button border border-ghost-edge px-5 font-semibold transition-[border-color,transform] ${quickTransition} hover:border-headlight-white active:scale-[0.97] ${focusRing}`;

/** The one yellow button on a screen (One Plate Rule). */
export const primaryButton = `inline-flex min-h-12 items-center justify-center rounded-button bg-kei-plate-yellow px-5 font-semibold text-garage-black transition-[background-color,transform] ${quickTransition} hover:bg-kei-plate-yellow-lit active:scale-[0.97] ${focusRing}`;

/**
 * Country pills (home hero, price panel, import guide). Use pillBase plus pillOn or pillOff:
 *   className={`${pillBase} ${isOn ? pillOn : pillOff}`}
 * active:scale gives a small press, the same feel as the buttons.
 */
export const pillBase = `inline-flex min-h-10 cursor-pointer items-center rounded-full border px-3.5 text-small transition-[background-color,color,border-color,transform] ${quickTransition} active:scale-[0.96] ${focusRing}`;
export const pillOn = "border-headlight-white bg-headlight-white font-semibold text-garage-black";
export const pillOff = "border-white/20 text-body-grey hover:border-headlight-white";

/** Text inputs and selects (filter panel, age check). */
export const field = `min-h-11 w-full rounded-field border border-field-edge bg-garage-black px-3 text-body ${focusRing}`;
