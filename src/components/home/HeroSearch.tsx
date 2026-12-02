"use client";
// Client component: the country picker keeps state (useState) and reacts to clicks.

import { useState } from "react";
import {
  destinations,
  defaultDestination,
  getDestination,
  type Destination,
} from "@/lib/destinations";
import { focusRing, quickTransition } from "@/lib/ui";

// Class strings live outside the component so they aren't rebuilt on every render.
const pillBase = `min-h-10 cursor-pointer rounded-full border px-3.5 text-small transition-[background-color,color,border-color,transform] ${quickTransition} active:scale-[0.96] ${focusRing}`;
const pillOn = "border-headlight-white bg-headlight-white font-semibold text-garage-black";
const pillOff = "border-white/20 bg-garage-black/50 text-body-grey hover:border-headlight-white";

/**
 * Search bar + "Shipping to" picker + the fact for the picked country.
 *
 * One piece of state (`dest`) feeds three things:
 *   - which pill looks selected,
 *   - the hidden `to` field sent with the search,
 *   - which fact is shown underneath.
 */
export function HeroSearch() {
  const [dest, setDest] = useState<Destination["code"]>(defaultDestination);
  const current = getDestination(dest);

  return (
    <div className="flex max-w-[580px] flex-col gap-4">
      {/* Search: a plain form. Submitting goes to /cars?q=…&to=… with no JavaScript needed. */}
      {/* Frosted bar: see-through fill + backdrop blur, visible because the hero photo is behind it. */}
      <form
        action="/cars"
        className="flex flex-wrap items-center gap-2.5 rounded-panel border border-white/10 bg-panel/70 p-2 backdrop-blur-md focus-within:outline-2 focus-within:outline-kei-plate-yellow"
      >
        <label htmlFor="hero-q" className="sr-only">
          Make, model or chassis code
        </label>
        {/* outline-none is safe: the whole bar shows the focus ring through focus-within. */}
        <input
          id="hero-q"
          name="q"
          type="search"
          placeholder="Make, model or chassis code"
          className="min-h-[52px] min-w-0 flex-1 basis-60 bg-transparent px-3 text-body text-headlight-white outline-none placeholder:text-fine-print-grey"
        />
        <input type="hidden" name="to" value={dest} />
        {/* On phones the button wraps under the input; grow makes it full width there instead of hanging left.
            sm:grow-0 puts it back to its own width when both fit on one line. */}
        <button
          type="submit"
          className={`min-h-[52px] grow cursor-pointer rounded-button sm:grow-0 bg-kei-plate-yellow px-[26px] font-semibold text-garage-black transition-[background-color,transform] ${quickTransition} hover:bg-kei-plate-yellow-lit active:scale-[0.97] ${focusRing}`}
        >
          Find cars I can import
        </button>
      </form>

      {/* Shipping to: one button per country. aria-pressed tells screen readers which one is on. */}
      <div role="group" aria-label="Shipping to" className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-small text-muted-grey">Shipping to</span>
        {destinations.map((d) => (
          <button
            key={d.code}
            type="button"
            aria-pressed={d.code === dest}
            aria-label={d.fullName}
            onClick={() => setDest(d.code)}
            className={`${pillBase} ${d.code === dest ? pillOn : pillOff}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      {/* The fact for the picked country. A new `key` on each change replays the fade-in. */}
      <p
        key={current.code}
        className="border-t border-white/10 pt-sm text-small text-pretty text-body-grey motion-safe:animate-rise"
      >
        <span className="font-semibold text-headlight-white">{current.lead}</span> {current.fact}
      </p>
    </div>
  );
}
