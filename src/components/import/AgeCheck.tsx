"use client";

import { useState } from "react";
import { VerdictBadge } from "@/components/verdict/VerdictBadge";
import type { Destination } from "@/lib/destinations";
import { getEligibleFrom, type Verdict } from "@/lib/eligibility/verdict";
import { blockTitle, field } from "@/lib/ui";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Newest year first, back to 1960.
const thisYear = new Date().getFullYear();
const years = Array.from({ length: thisYear - 1960 + 1 }, (_, i) => thisYear - i);

type AgeCheckProps = {
  destination: Destination;
};

/**
 * "Is your car old enough?": pick a build month and year, see the verdict straight away.
 * A client component, because the answer changes as you pick (useState).
 */
export function AgeCheck({ destination }: AgeCheckProps) {
  // Starts on a car that's already old enough in every country, so the first answer is a yes.
  const [month, setMonth] = useState(3);
  const [year, setYear] = useState(2001);

  const eligibleFrom = getEligibleFrom(year, month, destination);
  const canImport = new Date() >= eligibleFrom;

  const built = `${months[month - 1]} ${year}`;
  const turns = `${months[eligibleFrom.getMonth()]} ${eligibleFrom.getFullYear()}`;

  // Built in the same shape as the car page's verdict, so the same badge can show it.
  const verdict: Verdict = canImport
    ? {
        status: "can",
        badge: "Can import",
        reason: `A car built in ${built} turned ${destination.minAge} in ${turns}. Use the build date on its plate or registration, not the first registration date.`,
      }
    : {
        status: "later",
        badge: `${destination.name} from ${eligibleFrom.getFullYear()}`,
        reason: `A car built in ${built} turns ${destination.minAge} in ${turns}. Until then it can't come into ${destination.inSentence} under the age rule.`,
      };

  return (
    <section
      aria-labelledby="age-check"
      className="rounded-panel border border-hairline bg-panel p-md sm:p-lg"
    >
      <h2 id="age-check" className={blockTitle}>
        Is your car old enough?
      </h2>

      <div className="mt-4 flex flex-wrap gap-3">
        <div className="flex w-40 flex-col gap-1.5">
          <label htmlFor="age-month" className="text-small text-muted-grey">
            Month built
          </label>
          {/* Controlled select: value comes from state, onChange updates it. */}
          <select
            id="age-month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className={`${field} cursor-pointer font-semibold`}
          >
            {months.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex w-32 flex-col gap-1.5">
          <label htmlFor="age-year" className="text-small text-muted-grey">
            Year built
          </label>
          <select
            id="age-year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className={`${field} cursor-pointer font-mono font-semibold`}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* aria-live: when the answer changes, a screen reader reads the new one out. */}
      <div
        aria-live="polite"
        className="mt-5 flex flex-col items-start gap-3 rounded-card border border-hairline bg-garage-black p-4"
      >
        <VerdictBadge verdict={verdict} />
        <p className="text-body text-pretty">{verdict.reason}</p>
      </div>
    </section>
  );
}