import Link from "next/link";
import { focusRing, pageColumn, quickTransition } from "@/lib/ui";
import { Logo } from "./Logo";

// Footer links, in reading order. The grid fills left to right, so pairs sit side by side:
// Browse cars | How importing works, JDM terms | Sell on JDM Shift, Help centre | Terms.
const footerLinks = [
  { href: "/cars", label: "Browse cars" },
  { href: "/import/us", label: "How importing works" },
  { href: "/glossary", label: "JDM terms" },
  { href: "/sell", label: "Sell on JDM Shift" },
  { href: "/help", label: "Help centre" },
  { href: "/terms", label: "Terms" },
];

/**
 * Site-wide footer: logo, tagline, the marketplace disclaimer and the footer links.
 * Rendered once in app/layout.tsx, so every page gets it.
 */
export function SiteFooter() {
  return (
    // The <footer> spans the full width (for the top border); the column inside lines up with the page.
    <footer className="border-t border-hairline">
      <div
        className={`${pageColumn} flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between`}
      >
        <div className="flex flex-col items-start gap-4">
          <Logo size={30} />
          <p className="flex items-center gap-4 font-display font-stretch-125% font-bold text-label tracking-[0.2em] text-body-grey uppercase before:h-px before:w-8 before:bg-current after:h-px after:w-8 after:bg-current">
            Your ultimate JDM haven
          </p>
          <p className="max-w-[60ch] text-small text-pretty text-fine-print-grey">
            JDM Shift is a marketplace. Cars are listed and sold by independent sellers.
            Eligibility and cost figures are guidance and estimates; confirm with your customs
            authority or a licensed broker before you buy.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-16">
            {footerLinks.map((link) => (
              <li key={link.href}>
                {/* min-h-11: a 44px tall tap target, even though the text is small. */}
                <Link
                  href={link.href}
                  className={`inline-flex min-h-11 items-center text-small text-body-grey transition-colors ${quickTransition} hover:text-headlight-white ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
