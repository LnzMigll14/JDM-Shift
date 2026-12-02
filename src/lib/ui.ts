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
