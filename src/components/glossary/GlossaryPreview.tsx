import { featuredTerms } from "@/lib/glossary";
import { pageColumn, sectionTitle, sectionY } from "@/lib/ui";

/**
 * Home: "Words you'll meet". The six featured glossary terms.
 * A <dl> (description list) is the right element for term + definition pairs.
 */
export function GlossaryPreview() {
  const terms = featuredTerms();

  return (
    <section aria-labelledby="words-youll-meet" className="border-t border-divider">
      {/* Below lg the intro sits above the list; from lg it sits in a left column beside it. */}
      <div className={`${pageColumn} ${sectionY} grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]`}>
        <div className="flex flex-col gap-4">
          <h2 id="words-youll-meet" className={sectionTitle}>
            Words you&apos;ll meet
          </h2>
          <p className="max-w-[38ch] text-body text-pretty text-body-grey">
            Listings keep the terms sellers in Japan use. Here&apos;s what they mean before you read
            your first auction sheet.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {terms.map((term) => (
            <div key={term.slug} className="border-t border-hairline py-5">
              <dt className="font-mono text-small text-kei-plate-yellow">{term.term}</dt>
              <dd className="mt-2 text-body text-pretty text-body-grey">{term.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
