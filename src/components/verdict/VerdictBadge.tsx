import type { Verdict } from "@/lib/eligibility/verdict";

// Badge style per status (DESIGN.md): solid yellow = can, dashed = later, Stop Red = can't.
// Record<Verdict["status"], string> means "one entry for every status": add a fourth status
// and TypeScript points out that its style is missing.
const badgeStyles: Record<Verdict["status"], string> = {
  can: "bg-kei-plate-yellow text-garage-black",
  later: "border border-dashed border-badge-dash text-headlight-white",
  cannot: "border border-stop-red-edge bg-stop-red-ground text-stop-red-text",
};

type VerdictBadgeProps = {
  verdict: Verdict;
  /** Extra text after the badge, e.g. the country on cards: "Can import · UK". */
  suffix?: string;
};

/** The small verdict pill, used on listing cards and in the verdict box. */
export function VerdictBadge({ verdict, suffix }: VerdictBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-caption font-semibold ${badgeStyles[verdict.status]}`}
    >
      {verdict.badge}
      {suffix && ` · ${suffix}`}
    </span>
  );
}
