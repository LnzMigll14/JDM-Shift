/**
 * Small class-string helpers shared by components.
 *
 * Why this file exists: the same focus style was copied into SiteHeader and HeroSearch.
 * Keeping it in one place means a change here updates every component that uses it.
 */

/** Yellow ring shown when someone moves through the page with the keyboard (Tab). */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kei-plate-yellow";

/** The quick, smooth timing every interface transition uses (DESIGN.md › Motion). */
export const quickTransition = "duration-150 ease-out-strong";
