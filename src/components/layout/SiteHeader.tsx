"use client";
// Client component: it calls usePathname(), which only works in the browser.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { focusRing, quickTransition } from "@/lib/ui";
import { Logo } from "./Logo";

// The main navigation. Add or reorder links here; the markup below loops over this list.
const links = [
  { href: "/cars", label: "Browse cars" },
  { href: "/import/us", label: "How importing works" },
  { href: "/glossary", label: "JDM terms" },
  { href: "/sell", label: "Sell on JDM Shift" },
];

/**
 * Site-wide header: logo, main links and a Sign in button.
 *
 * On the home page it floats over the hero photo (absolute + transparent border).
 * On every other page it sits in the normal flow, so it never covers content.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-30 border-b border-white/10"
          : "relative border-b border-divider"
      }
    >
      {/* Same max width and side padding (px-lg) as the page content, so edges line up. */}
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-10 gap-y-4 px-lg py-4">
        <Logo size={30} />

        {/* flex-1 makes the nav take the free space, which pushes Sign in to the right edge. */}
        <nav
          aria-label="Main"
          className="flex flex-1 flex-wrap gap-x-7 gap-y-1"
        >
          {links.map((link) => {
            // Highlight the link for the page we're on (also covers sub-pages like /cars/123).
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-sm py-1.5 text-[15px] font-medium transition-colors ${quickTransition} hover:text-kei-plate-yellow ${
                  isActive ? "text-kei-plate-yellow" : "text-body-grey"
                } ${focusRing}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Ghost button: transparent with a border that brightens on hover. */}
        <Link
          href="/sign-in"
          className={`inline-flex min-h-11 items-center rounded-field border border-ghost-edge px-[18px] text-[15px] font-medium transition-[border-color,transform] ${quickTransition} hover:border-headlight-white background active:scale-[0.97] ${focusRing}`}
        >
          Sign in
        </Link>
      </div>
    </header>
  );
}
