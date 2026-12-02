import Image from "next/image";
import { pageColumn } from "@/lib/ui";
import { HeroSearch } from "./HeroSearch";

/**
 * Home hero: full-bleed night photo, headline, intro and the search + shipping picker.
 *
 * Built as three stacked layers inside one `relative` section:
 *   1. the photo        (absolute, behind everything)
 *   2. three gradients  (absolute, keep the text readable)
 *   3. the content      (normal flow, on top)
 *
 * A server component; only <HeroSearch /> runs in the browser.
 */
export function Hero() {
  return (
    // `relative`: the absolute layers position against this section.
    // `isolate`: the negative z-index layers stay inside it instead of slipping behind the page.
    <section className="relative isolate overflow-hidden">
      {/* Layer 1: the photo. Flipped so the car sits right and the text side stays dark. */}
      <Image
        src="/cars/hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[30%_62%] -scale-x-100 motion-safe:animate-settle"
      />

      {/* Layer 2: gradients (allowed by DESIGN.md's No Wash Rule: they keep text readable over a photo). */}
      {/* Left: solid dark behind the text, clear over the car. The %s set where each colour stop sits. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-garage-black from-25% via-garage-black/85 via-45% to-transparent to-75%"
      />
      {/* Bottom: melts the photo into the black page below. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-garage-black via-transparent to-transparent"
      />
      {/* Top: keeps the floating header's links readable. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-garage-black/70 to-transparent"
      />
      {/* Phones only: on a narrow screen the text sits over the car, so dim the whole photo a little more. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-garage-black/45 md:hidden"
      />

      {/* Layer 3: the content. Top padding clears the floating header (smaller on phones, where the
          screen is short); less padding below than above looks optically centred. */}
      <div className={`${pageColumn} flex min-h-svh flex-col justify-center pt-28 pb-16 sm:pt-40 sm:pb-24`}>
        <div className="flex max-w-[700px] flex-col">
          {/* Group 1, the message: headline + intro, spaced tightly. */}
          <h1 className="font-display font-stretch-125% font-extrabold text-display uppercase">
            Find the car.
            <br />
            Know it can
            <br />
            <span className="text-kei-plate-yellow">come home.</span>
          </h1>

          {/* max-w-[44ch]: number first, then the unit (ch = about one character wide). */}
          {/* text-pretty: the browser avoids leaving one short word alone on the last line. */}
          <p className="mt-5 max-w-[44ch] text-lead text-pretty text-body-grey motion-safe:animate-rise sm:mt-6">
            Cars listed by sellers in Japan. Each one shows whether it can be imported to your country,
            and roughly what it costs once it lands.
          </p>

          {/* Group 2, the action: more space above separates it from the message. */}
          <div className="mt-10 sm:mt-12">
            <HeroSearch />
          </div>
        </div>
      </div>
    </section>
  );
}
