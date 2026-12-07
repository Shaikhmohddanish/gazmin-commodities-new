"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Page-wide effects, mounted once in the layout:
 * - [data-reveal] blocks settle once, starting just before they reach the screen so they are in place as
 *   they arrive (the hero's map card, and the WordPress-style headings and photos);
 * - [data-loop] zones run their loops only while on screen (.is-live).
 * The layout stays mounted across client navigations, so the scan re-runs per route.
 * If this component never mounts (the script bundle failed to load), the layout's inline timer shows
 * every [data-reveal] block after 3 seconds, so no heading or photo stays invisible.
 */
export function Effects() {
  const path = usePathname();

  useEffect(() => {
    // Tells the layout's fallback timer that reveals are in hand (it shows everything if this never runs).
    document.documentElement.classList.add("fx-ready");
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          reveal.unobserve(e.target);
        }),
      { rootMargin: "0px 0px 10% 0px" },
    );
    const loops = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)));
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => reveal.observe(el));
    document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));
    return () => {
      reveal.disconnect();
      loops.disconnect();
    };
  }, [path]);

  return null;
}
