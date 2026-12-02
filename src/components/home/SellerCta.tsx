import Image from "next/image";
import Link from "next/link";
import { focusRing, pageColumn, quickTransition, sectionTitle, sectionY } from "@/lib/ui";

/**
 * Home: the invitation for sellers. A card with the copy on one side and a photo on the other.
 * Phones and tablets: photo on top, copy below. Desktop (lg): side by side.
 */
export function SellerCta() {
  return (
    <section aria-labelledby="sell-on-jdm-shift" className={`${pageColumn} ${sectionY}`}>
      {/* overflow-hidden clips the photo to the card's rounded corners. */}
      <div className="grid overflow-hidden rounded-panel border border-hairline bg-panel lg:grid-cols-[1.15fr_1fr]">
        {/* Copy. order-2 shows it after the photo on small screens; it stays first in the code,
            so screen readers still read the heading first. */}
        <div className="order-2 flex flex-col items-start justify-center gap-4 p-md sm:gap-5 sm:p-lg lg:order-1 lg:p-xl">
          <h2 id="sell-on-jdm-shift" className={sectionTitle}>
            Sell your stock to buyers who&apos;ve done the homework
          </h2>
          <p className="max-w-[48ch] text-body text-pretty text-body-grey">
            Buyers message you after checking eligibility and cost, so your first reply isn&apos;t an
            import lesson.
          </p>
          <Link
            href="/sell"
            className={`mt-2 inline-flex min-h-12 items-center rounded-button border border-ghost-edge px-6 font-semibold transition-[border-color,transform] ${quickTransition} hover:border-headlight-white active:scale-[0.97] ${focusRing}`}
          >
            List your cars
          </Link>
        </div>

        {/* Photo. next/image with `fill` needs a parent that is `relative` and has a height:
            an aspect ratio gives it one on small screens (wider on tablets, so the photo doesn't
            push the copy off screen); on desktop the grid row stretches it
            to the copy's height (lg:aspect-auto). */}
        <div className="relative order-1 aspect-[16/10] sm:aspect-[2/1] lg:order-2 lg:aspect-auto">
          <Image
            src="/cars/gtr-rear.webp"
            alt="Rear of a black R34 Skyline GT-R in an underground car park"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
