"use client";
// Client component: it uses state (the phone menu), effects (Escape key) and usePathname().

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { focusRing, pageColumn, quickTransition } from "@/lib/ui";
import { Logo } from "./Logo";

// The main navigation. Add or reorder links here; both the desktop row and the phone menu loop over this list.
// match: the path that counts as "this section" when it differs from href. The import link opens
// the US guide, but it should light up on every country's guide (/import/uk, /import/au…).
type NavLink = { href: string; label: string; match?: string };

const links: NavLink[] = [
  { href: "/cars", label: "Browse cars" },
  { href: "/import/us", match: "/import", label: "How importing works" },
  { href: "/glossary", label: "JDM terms" },
  { href: "/sell", label: "Sell on JDM Shift" },
];

/**
 * Site-wide header: logo, main links and a Sign in button.
 *
 * Desktop (lg, 1024px and up): one row of links.
 * Phones and tablets: a menu button that opens a full-screen panel with the same links.
 *
 * On the home page it floats over the hero photo (absolute + transparent border).
 * On every other page it sits in the normal flow, so it never covers content.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  // Is this link the page we're on? (Also matches sub-pages like /cars/123.)
  // Defined once here, at the top of the component, so both menus can use it.
  const isActive = (link: NavLink) => {
    const base = link.match ?? link.href;
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  // While the phone menu is open: close it with Escape, close it if the screen grows to desktop width,
  // and stop the page behind it from scrolling. The cleanup undoes all three when it closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)"); // Tailwind's lg breakpoint, where the desktop links appear
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Open on phones: the header becomes a full-screen layer (fixed, full height, solid background).
  const headerClass = open
    ? "fixed inset-0 z-40 flex h-svh flex-col bg-garage-black"
    : isHome
      ? "absolute inset-x-0 top-0 z-30 border-b border-white/10"
      : "relative border-b border-divider";

  return (
    <header className={headerClass}>
      {/* The row: same max width and side padding (px-lg) as the page content, so edges line up. */}
      <div className={`${pageColumn} flex items-center gap-x-10 py-4`}>
        <Logo size={30} />

        {/* Desktop links: hidden below lg (1024px), where four links would wrap onto two lines. flex-1 pushes Sign in right. */}
        <nav aria-label="Main" className="hidden flex-1 gap-x-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link) ? "page" : undefined}
              className={`rounded-sm py-1.5 text-[15px] font-medium transition-colors ${quickTransition} hover:text-kei-plate-yellow ${
                isActive(link) ? "text-kei-plate-yellow" : "text-body-grey"
              } ${focusRing}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Sign in: a ghost button whose border brightens on hover. */}
        <Link
          href="/sign-in"
          className={`hidden min-h-11 items-center rounded-field border border-ghost-edge px-[18px] text-[15px] font-medium transition-[border-color,transform] ${quickTransition} hover:border-headlight-white active:scale-[0.97] lg:inline-flex ${focusRing}`}
        >
          Sign in
        </Link>

        {/* Menu button for phones and tablets. lg:hidden removes it on desktop. */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`ml-auto inline-flex size-11 cursor-pointer items-center justify-center rounded-field text-headlight-white lg:hidden ${focusRing}`}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
          </svg>
        </button>
      </div>

      {/* Phone menu panel: AFTER the row's closing </div>, so it sits below the row.
          flex-1 fills the rest of the screen height; overflow-y-auto scrolls it on very short screens. */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="flex flex-1 flex-col overflow-y-auto border-t border-white/10 px-md pt-2 pb-8 sm:px-lg transition-[opacity,translate] duration-200 ease-out-strong starting:-translate-y-2 starting:opacity-0 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link) ? "page" : undefined}
                  className={`flex min-h-12 items-center border-b border-hairline text-body font-medium ${
                    isActive(link) ? "text-kei-plate-yellow" : "text-headlight-white"
                  } ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/sign-in"
            onClick={() => setOpen(false)}
            className={`mt-auto flex min-h-12 items-center justify-center rounded-button border border-ghost-edge font-medium active:scale-[0.97] ${focusRing}`}
          >
            Sign in
          </Link>
        </nav>
      )}
    </header>
  );
}
