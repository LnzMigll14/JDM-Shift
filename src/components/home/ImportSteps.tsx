import { pageColumn, sectionTitle, sectionY } from "@/lib/ui";

// The four stops of an import, in order. Edit the copy here; the section loops over it.
const steps = [
  {
    n: "01",
    label: "Find",
    title: "Pick a car from Japan",
    body: "Photos, the auction sheet and the chassis code up front, from sellers based in Japan.",
  },
  {
    n: "02",
    label: "Check",
    title: "See if it can come home",
    body: "Set where you're shipping to. Each car shows whether your country's age and steering rules allow it, and why.",
  },
  {
    n: "03",
    label: "Cost",
    title: "Know the real total",
    body: "The asking price is only the start. See an estimate with export fees, shipping, duty and tax added in.",
  },
  {
    n: "04",
    label: "Buy",
    title: "Deal with the seller",
    body: "Ask questions, agree terms with the seller and follow a paperwork checklist written for your country.",
  },
];

/**
 * Home: "The import path, in four stops".
 * Steps are an <ol> because their order matters. 1 column on phones, 2 on tablets, 4 on desktop.
 */
export function ImportSteps() {
  return (
    <section aria-labelledby="import-path" className="border-y border-divider bg-bay-floor">
      <div className={`${pageColumn} ${sectionY} flex flex-col gap-10 md:gap-12`}>
        {/* Heading row: side by side when there's room, stacked when there isn't (flex-wrap). */}
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="import-path" className={`max-w-[36rem] ${sectionTitle}`}>
            The import path, in four stops
          </h2>
          <p className="max-w-[28rem] text-body text-pretty text-body-grey">
            First import? You don&apos;t need the jargon yet. Every listing walks you through these
            four stops.
          </p>
        </div>

        {/* gap-px over a hairline background draws the 1px lines between the cells. */}
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.n}
              className="flex flex-col gap-3 bg-bay-floor px-md pt-6 pb-8 sm:gap-3.5 sm:px-7 sm:pt-8 sm:pb-10"
            >
              <span className="font-mono text-label text-kei-plate-yellow uppercase">
                {step.n} — {step.label}
              </span>
              <h3 className="text-title font-semibold text-balance">{step.title}</h3>
              <p className="text-small text-pretty text-body-grey">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
