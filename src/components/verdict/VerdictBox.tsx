import type { Verdict } from "@/lib/eligibility/verdict";
import { VerdictBadge } from "./VerdictBadge";

type VerdictBoxProps = {
  verdict: Verdict;
};

/** The import verdict for one car and one country: badge, reason, and the guidance note. */
export function VerdictBox({ verdict }: VerdictBoxProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-card border border-hairline bg-garage-black p-md">
      <VerdictBadge verdict={verdict} />
      <p className="text-body text-pretty">{verdict.reason}</p>
      <p className="text-caption text-pretty text-fine-print-grey">
        Guidance only. Confirm with your customs authority or a licensed broker before you buy.
      </p>
    </div>
  );
}
