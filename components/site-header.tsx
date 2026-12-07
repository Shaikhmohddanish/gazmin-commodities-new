"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { menu } from "@/content";

/** The WordPress header: dark chrome, sticky, the GazMin lockup with its "Commodities" wordmark, the menu in a glass capsule,
 *  and below 922px a menu button that opens the menu as a panel under the bar (Astra's dropdown).
 *  The menu belongs to the page it was opened on, so any navigation (a link, the logo, Back) closes it;
 *  Escape closes it too and hands focus back to the button. */
export function SiteHeader() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const links = (onClick?: () => void) => (
    <ul>
      {menu.map((l) => (
        <li key={l.href}>
          <Link href={l.href} aria-current={current(l.href) ? "page" : undefined} onClick={onClick}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="ga-header">
      <div className="ga-header__bar">
        <Logo />
        <nav className="ga-nav" aria-label="Primary">
          {links()}
        </nav>
        <button
          ref={button}
          type="button"
          className="ga-menu-toggle menu-toggle"
          aria-expanded={open}
          aria-controls="ga-mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : path)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {/* Astra's class names on the button and panel, as on the WordPress site (the verify harness finds them by these). */}
      <nav id="ga-mobile-menu" className="ga-mobile-menu ast-mobile-header-content" aria-label="Menu" hidden={!open}>
        {links(() => setOpenOn(null))}
      </nav>
    </header>
  );
}

/** The client's official lockup (gazminintl.com, 500x220) beside the gold "Commodities" wordmark. */
export function Logo() {
  return (
    <Link className="ga-logo" href="/" aria-label="GazMin Commodities - Home">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: the logo is served as is */}
      <img className="ga-logo-mark" src="/media/logo-gazmin.png" alt="GazMin International" width={500} height={220} />
      <span className="ga-logo-text">
        <span className="ga-logo-name">Commodities</span>
      </span>
    </Link>
  );
}
