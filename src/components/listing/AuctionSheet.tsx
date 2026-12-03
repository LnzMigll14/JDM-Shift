import Link from "next/link";
import { bodyParts, describeMark } from "@/lib/auction-sheet";
import type { Listing } from "@/lib/sample-listings";
import { blockTitle, focusRing } from "@/lib/ui";

type AuctionSheetProps = {
  listing: Listing;
};

/**
 * "Auction sheet": a redrawn sheet on paper (grades + body map with the inspector's marks),
 * and beside it what it all means in plain English.
 * The paper uses the auction-paper / auction-ink tokens, the one light surface on the site.
 */
export function AuctionSheet({ listing }: AuctionSheetProps) {
  const sheet = listing.auctionSheet;

  // The three grade boxes across the top of the paper. Japanese labels, as on a real sheet.
  const paperGrades = [
    { ja: "評価点", en: "Grade", value: listing.auctionGrade },
    { ja: "外装", en: "Exterior", value: sheet.exteriorGrade },
    { ja: "内装", en: "Interior", value: sheet.interiorGrade },
  ];

  return (
    <section aria-labelledby="auction-sheet" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="auction-sheet" className={blockTitle}>
          Auction sheet
        </h2>
        <Link
          href="/glossary#auction-sheet"
          className={`text-small text-muted-grey underline underline-offset-4 hover:text-headlight-white ${focusRing}`}
        >
          What&apos;s an auction sheet?
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-[minmax(0,16rem)_1fr]">
        {/* The paper. figure + figcaption: a picture with its caption. */}
        <figure className="flex flex-col gap-3 rounded-card bg-auction-paper p-4 text-auction-ink">
          <div className="grid grid-cols-3 gap-1.5">
            {paperGrades.map((grade) => (
              <div key={grade.en} className="flex flex-col border border-auction-ink/25 px-2 py-1.5">
                <span className="font-jp text-caption leading-tight">
                  {grade.ja}
                  <span className="sr-only"> ({grade.en})</span>
                </span>
                <span className="font-mono text-title leading-tight font-semibold">{grade.value}</span>
              </div>
            ))}
          </div>

          {/* Body map: the car from above, front at the top, with each mark written on its panel.
              role="img" + aria-label: screen readers get one sentence instead of every shape.
              The marks are listed in text beside the paper, so nothing is lost. */}
          <svg
            viewBox="0 0 120 222"
            role="img"
            aria-label={`Body map with ${sheet.marks.length} marked ${sheet.marks.length === 1 ? "panel" : "panels"}`}
            className="mx-auto w-full max-w-[12rem]"
          >
            <g fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5}>
              {/* Body */}
              <rect x="28" y="6" width="64" height="210" rx="22" />
              {/* Windscreen, roof, rear window */}
              <path d="M34 72 Q60 62 86 72 L82 92 Q60 86 38 92 Z" />
              <rect x="38" y="96" width="44" height="40" rx="6" />
              <path d="M38 140 Q60 146 82 140 L86 158 Q60 166 34 158 Z" />
              {/* Wheels */}
              <rect x="22" y="34" width="8" height="26" rx="3" />
              <rect x="90" y="34" width="8" height="26" rx="3" />
              <rect x="22" y="162" width="8" height="26" rx="3" />
              <rect x="90" y="162" width="8" height="26" rx="3" />
            </g>
            {sheet.marks.map((mark) => {
              const part = bodyParts[mark.part];
              return (
                <text
                  key={`${mark.code}-${mark.part}`}
                  x={part.x}
                  y={part.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-current font-mono text-[11px] font-semibold"
                >
                  {mark.code}
                </text>
              );
            })}
          </svg>

          <figcaption className="text-caption text-auction-ink/70">
            Redrawn from the inspector&apos;s sheet. Front of the car at the top.
          </figcaption>
        </figure>

        {/* What it means */}
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-card border border-hairline bg-panel p-4">
              <p className="text-caption text-muted-grey">Overall grade</p>
              <p className="font-mono text-headline">{listing.auctionGrade}</p>
              <p className="text-caption text-fine-print-grey">Scale of 1 to 6</p>
            </div>
            <div className="rounded-card border border-hairline bg-panel p-4">
              <p className="text-caption text-muted-grey">Interior</p>
              <p className="font-mono text-headline">{sheet.interiorGrade}</p>
              <p className="text-caption text-fine-print-grey">A (like new) to E</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-small font-semibold">In plain English</h3>
            <p className="text-body text-pretty text-body-grey">{sheet.summary}</p>
          </div>

          {/* The marks from the body map, decoded. */}
          <div className="flex flex-col gap-2">
            <h3 className="text-small font-semibold">Marks on the body map</h3>
            <dl className="flex flex-col">
              {sheet.marks.map((mark) => (
                <div
                  key={`${mark.code}-${mark.part}`}
                  className="flex gap-3 border-t border-hairline py-2 text-small"
                >
                  <dt className="w-8 shrink-0 font-mono text-kei-plate-yellow">{mark.code}</dt>
                  <dd className="text-body-grey">
                    {describeMark(mark.code)} · {bodyParts[mark.part].label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-small font-semibold">Inspector&apos;s notes, translated</h3>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-body-grey marker:text-fine-print-grey">
              {sheet.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
