import Link from "next/link";
import type { ImportGuide } from "@/lib/import-guides";
import { primaryButton } from "@/lib/ui";

type AtAGlanceProps = {
  facts: ImportGuide["facts"];
  reviewed?: string;
  /** Where the yellow button goes: /cars?to=us */
  ctaHref: string;
  ctaLabel: string;
};

/** The summary card: the rule in four lines, when it was checked, and the one yellow action. */
export function AtAGlance({ facts, reviewed, ctaHref, ctaLabel }: AtAGlanceProps) {
  // "2026-11-30" → "30 Nov 2026". timeZone "UTC": the date string means midnight UTC,
  // so without it a visitor in the Americas would see 29 Nov.
  const reviewedLabel = reviewed
    ? new Date(reviewed).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : undefined;

  return (
    <aside
      aria-labelledby="at-a-glance"
      className="rounded-panel border border-hairline bg-panel p-5"
    >
      <h2 id="at-a-glance" className="text-title-sm font-semibold">
        At a glance
      </h2>

      {/* Two columns: label | value. Each row is a div holding its dt and dd, which HTML allows. */}
      <dl className="mt-3 flex flex-col gap-2 text-small">
        {facts.map((fact) => (
          <div key={fact.label} className="grid grid-cols-[7rem_1fr] gap-x-3">
            <dt className="text-muted-grey">{fact.label}</dt>
            <dd className={fact.mono ? "font-mono text-label" : undefined}>{fact.value}</dd>
          </div>
        ))}
        {reviewedLabel && (
          <div className="grid grid-cols-[7rem_1fr] gap-x-3">
            <dt className="text-muted-grey">Last reviewed</dt>
            <dd>{reviewedLabel}</dd>
          </div>
        )}
      </dl>

      {/* The page's one yellow action (One Plate Rule). */}
      <Link href={ctaHref} className={`${primaryButton} mt-5 w-full`}>
        {ctaLabel}
      </Link>
    </aside>
  );
}