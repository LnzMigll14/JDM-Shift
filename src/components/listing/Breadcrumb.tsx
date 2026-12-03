import Link from "next/link";
import { focusRing } from "@/lib/ui";

export type Crumb = {
  label: string;
  /** Leave out for the current page (the last crumb). */
  href?: string;
};

type BreadcrumbProps = {
  items: Crumb[];
};

/**
 * "Browse cars / Nissan / Skyline GT-R V-spec".
 * An <ol> because the order is the path; aria-current marks where you are.
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted-grey">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {/* The slash is decoration: hidden from screen readers, which announce the list instead. */}
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className={`rounded-sm underline-offset-4 hover:text-headlight-white hover:underline ${focusRing}`}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-headlight-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
