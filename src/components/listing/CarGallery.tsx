"use client";
// Client component: remembers which photo is showing (useState) and reacts to clicks.

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/sample-listings";
import { focusRing, quickTransition } from "@/lib/ui";

type CarGalleryProps = {
  photos: Photo[];
};

/** How many thumbnails to show before the last one becomes "+N". */
const MAX_THUMBS = 5;

/**
 * Big photo + a row of thumbnails. Clicking a thumbnail shows that photo.
 * With only one photo, the thumbnail row is hidden.
 */
export function CarGallery({ photos }: CarGalleryProps) {
  // Which photo is showing, by position in the list. Starts on the first.
  const [current, setCurrent] = useState(0);
  const photo = photos[current];

  // Only the first few get a thumbnail; the rest are counted on the last one ("+20").
  const thumbs = photos.slice(0, MAX_THUMBS);
  const hiddenCount = photos.length - thumbs.length;

  return (
    <section aria-label="Photos" className="flex flex-col gap-2">
      {/* Big photo. A fixed shape (aspect ratio) so the page doesn't jump while it loads. */}
      <div className="relative aspect-16/10 overflow-hidden rounded-card bg-photo-well">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        {/* "1 / 5". aria-live: screen readers announce the new number when the photo changes.
            Hidden for a single photo, where "1 / 1" says nothing. */}
        {photos.length > 1 && (
          <p
            aria-live="polite"
            className="absolute right-3 bottom-3 rounded-full bg-garage-black/70 px-2.5 py-1 font-mono text-caption backdrop-blur-sm"
          >
            {current + 1} / {photos.length}
          </p>
        )}
      </div>

      {/* Thumbnails: only when there's more than one photo to pick from. */}
      {photos.length > 1 && (
        <ul className="grid grid-cols-5 gap-2">
          {thumbs.map((thumb, index) => {
            const isSelected = index === current;
            // The last thumbnail carries the "+N" count when some photos have no thumbnail.
            const showsMore = index === thumbs.length - 1 && hiddenCount > 0;

            return (
              <li key={thumb.src}>
                <button
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Show photo ${index + 1} of ${photos.length}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-field border-2 transition-[border-color,opacity] ${quickTransition} ${
                    isSelected
                      ? "border-kei-plate-yellow"
                      : "border-transparent opacity-70 hover:opacity-100"
                  } ${focusRing}`}
                >
                  {/* alt="": the button's aria-label already says what it is. */}
                  <Image src={thumb.src} alt="" fill sizes="120px" className="object-cover" />
                  {showsMore && (
                    <span className="absolute inset-0 grid place-items-center bg-garage-black/70 font-mono text-small font-semibold">
                      +{hiddenCount}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}