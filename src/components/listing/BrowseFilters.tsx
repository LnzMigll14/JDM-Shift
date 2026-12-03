import Link from "next/link";
import { destinations } from "@/lib/destinations";
import { gradeOptions, makeOptions, type ListingFilters } from "@/lib/search";
import { field, focusRing, quickTransition } from "@/lib/ui";

type BrowseFiltersProps = {
  /** The filters currently applied, so each field starts on the right value. */
  filters: ListingFilters;
  to: string;
};

// Shared styles. Each group is a <fieldset> with a <legend>: the correct way to name a group of inputs.
const legendClass = "mb-3 text-small font-semibold";
const optionRow = "flex min-h-9 cursor-pointer items-center gap-3 text-small";
const tick = "size-4 cursor-pointer accent-kei-plate-yellow"; // accent- colours the native checkbox/radio

// Grade pills: the real radio is hidden (sr-only) and the label is styled with has-checked:,
// which applies when the input inside the label is checked.
const pill = `inline-flex min-h-10 cursor-pointer items-center rounded-full border border-white/20 px-3.5 text-small transition-colors ${quickTransition} hover:border-headlight-white has-checked:border-headlight-white has-checked:bg-headlight-white has-checked:font-semibold has-checked:text-garage-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-kei-plate-yellow`;

/**
 * The filter panel on /cars: a plain GET form. Apply loads /cars?…with every field…
 * and the page filters from the URL. No state, so it stays a server component.
 *
 * "Only cars I can import now" waits for the eligibility engine (src/lib/eligibility).
 */
export function BrowseFilters({ filters, to }: BrowseFiltersProps) {
  // Why the form needs a key:
  // Links like Clear, the breadcrumb or the header's "Browse cars" change the URL without
  // reloading the page, so React keeps this same form on screen. defaultChecked and defaultValue
  // only set a field's FIRST value, so the old ticks would stay (and Apply would send them again).
  // A key that changes with the filters makes React throw the old form away and build a fresh
  // one with the right values.
  const formKey = JSON.stringify({ ...filters, to });

  return (
    <aside aria-label="Filters">
      {/* divide-y draws a hairline between each group. */}
      <form
        key={formKey}
        method="get"
        action="/cars"
        className="flex flex-col divide-y divide-hairline rounded-panel border border-hairline bg-panel px-md"
      >
        {/* Keeps the search text when filters change. */}
        <input type="hidden" name="q" value={filters.q} />

        {/* Shipping to */}
        <div className="flex flex-col gap-2 py-5">
          <label htmlFor="filter-to" className="text-small font-semibold">
            Shipping to
          </label>
          <select
            id="filter-to"
            name="to"
            defaultValue={to}
            className={`${field} cursor-pointer`}
          >
            {destinations.map((d) => (
              <option key={d.code} value={d.code}>
                {d.fullName}
              </option>
            ))}
          </select>
        </div>

        {/* Make: checkboxes share name="make", so several can be sent at once.
            Each group: a div holds the spacing (py-5), because a <legend> ignores its fieldset's padding.
            The <legend> must be the fieldset's first child, outside any inner div. */}
        <div className="py-5">
          <fieldset>
            <legend className={legendClass}>Make</legend>
            <div className="flex flex-col">
              {makeOptions.map((make) => (
                <label key={make} className={optionRow}>
                  <input
                    type="checkbox"
                    name="make"
                    value={make}
                    defaultChecked={filters.makes.includes(make)}
                    className={tick}
                  />
                  {make}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Year built */}
        <div className="py-5">
          <fieldset>
            <legend className={legendClass}>Year</legend>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-year-from"
                  className="text-caption text-muted-grey"
                >
                  From
                </label>
                <input
                  id="filter-year-from"
                  name="yearFrom"
                  type="number"
                  inputMode="numeric"
                  min={1960}
                  placeholder="1990"
                  defaultValue={filters.yearFrom}
                  className={`${field} font-mono`}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-year-to"
                  className="text-caption text-muted-grey"
                >
                  To
                </label>
                <input
                  id="filter-year-to"
                  name="yearTo"
                  type="number"
                  inputMode="numeric"
                  min={1960}
                  placeholder="2001"
                  defaultValue={filters.yearTo}
                  className={`${field} font-mono`}
                />
              </div>
            </div>
          </fieldset>
        </div>

        {/* Auction grade, at least: radio pills. "Any" sends an empty value = no filter. */}
        <div className="py-5">
          <fieldset>
            <legend className={legendClass}>Auction grade, at least</legend>
            <div className="flex flex-wrap gap-2">
              <label className={pill}>
                <input
                  type="radio"
                  name="grade"
                  value=""
                  defaultChecked={!filters.minGrade}
                  className="sr-only"
                />
                Any
              </label>
              {gradeOptions.map((grade) => (
                <label key={grade} className={pill}>
                  <input
                    type="radio"
                    name="grade"
                    value={grade}
                    defaultChecked={filters.minGrade === Number(grade)}
                    className="sr-only"
                  />
                  {grade}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Transmission */}
        <div className="py-5">
          <fieldset>
            <legend className={legendClass}>Transmission</legend>
            <div className="flex flex-col">
              {["Any", "Manual", "Automatic"].map((option) => (
                <label key={option} className={optionRow}>
                  <input
                    type="radio"
                    name="transmission"
                    value={option === "Any" ? "" : option}
                    defaultChecked={(filters.transmission ?? "Any") === option}
                    className={tick}
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Actions: Apply is the one yellow action (One Plate Rule); Clear is a quiet link. */}
        <div className="flex items-center gap-4 py-5">
          <button
            type="submit"
            className={`min-h-11 flex-1 cursor-pointer rounded-button bg-kei-plate-yellow px-5 font-semibold text-garage-black transition-[background-color,transform] ${quickTransition} hover:bg-kei-plate-yellow-lit active:scale-[0.97] ${focusRing}`}
          >
            Apply
          </button>
          {/* Clear drops the search and filters but keeps the country. */}
          <Link
            href={`/cars?to=${to}`}
            className={`inline-flex min-h-11 items-center text-small text-muted-grey underline-offset-4 hover:text-headlight-white hover:underline ${focusRing}`}
          >
            Clear
          </Link>
        </div>
      </form>
    </aside>
  );
}
