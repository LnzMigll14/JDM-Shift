import Link from "next/link";
import { destinations, type Destination } from "@/lib/destinations";
import { pillBase, pillOff, pillOn } from "@/lib/ui";

type CountrySwitcherProps = {
  /** The country whose guide is showing. */
  current: Destination["code"];
};

/**
 * US · Canada · UK · Australia · Philippines. Each pill is a link to that country's guide,
 * so it's a <nav>: it moves between pages, it doesn't change a setting.
 */
export function CountrySwitcher({ current }: CountrySwitcherProps) {
  return (
    <nav aria-label="Import guides by country" className="flex flex-wrap gap-2">
      {destinations.map((d) => {
        const isOn = d.code === current;
        return (
          <Link
            key={d.code}
            href={`/import/${d.code}`}
            // "page": this link is the page you're on. Screen readers say "current page".
            aria-current={isOn ? "page" : undefined}
            className={`${pillBase} ${isOn ? pillOn : pillOff}`}
          >
            {d.name}
          </Link>
        );
      })}
    </nav>
  );
}