import Link from "next/link";
import { focusRing } from "@/lib/ui";

type LogoProps = {
  /** Height of the shift-gate mark in px. The wordmark scales with it. Header: 30, footer: 34. */
  size?: number;
};

/**
 * The JDM Shift logo: the shift-gate mark + the "JDM SHIFT" wordmark, linking home.
 * The mark is a 6-speed gate (three vertical bars + one cross bar); the yellow dot is the knob in 5th gear.
 *
 * A server component: no state, no browser-only code.
 */
export function Logo({ size = 30 }: LogoProps) {
  return (
    <Link href="/" aria-label="JDM Shift home" className={`inline-flex items-center gap-2.5 rounded-field ${focusRing}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth={7}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 12v40M32 12v40M52 12v40M12 32h40" />
        <circle cx="52" cy="12" r="9" fill="#F4C430" stroke="#0B0B0C" strokeWidth={3} />
      </svg>
      {/* `wordmark` is a custom utility from src/styles/typography.css. Inline style because the size is computed. */}
      <span className="wordmark hover:text-kei-plate-yellow transition-colors" style={{ fontSize: Math.round(size * 0.72) }}>
        JDM SHIFT
      </span>
    </Link>
  );
}
