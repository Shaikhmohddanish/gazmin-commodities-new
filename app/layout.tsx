import type { Metadata, Viewport } from "next";
import { DM_Sans, League_Spartan, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter, WhatsAppLink } from "@/components/site-footer";
import { Effects } from "@/components/effects";
import { motionScript } from "@/components/motion-key";
import { JsonLd, organization, website } from "@/components/json-ld";
import { SITE_URL } from "@/content";

// The WordPress theme's faces (functions.php): Playfair Display for headings, DM Sans for the interface.
// Body copy is Times New Roman, a system face, as on the WordPress site. The heroes' titles use the demo's League Spartan.
const heading = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });
const display = League_Spartan({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-league-spartan", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "GazMin Commodities", template: "%s | GazMin Commodities" },
  description:
    "GazMin Commodities, Business Bay, Dubai: a trusted international supplier of strategic commodities to governments and industrial clients.",
  applicationName: "GazMin Commodities",
  robots: { index: true, follow: true },
  appleWebApp: { capable: true, title: "GazMin", statusBarStyle: "black" },
};

const revealFallback = `setTimeout(function(){if(!document.documentElement.classList.contains("fx-ready"))document.querySelectorAll("[data-reveal]").forEach(function(e){e.classList.add("is-in")})},3000);`;

// The dark theme's header chrome, so the browser bar on phones continues the header.
export const viewport: Viewport = { themeColor: "#16264c", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: Next 16 turns smooth scrolling off during route changes only when asked, so a new page opens at its top at once.
    <html lang="en" className={`${heading.variable} ${body.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Reveals hide only once this runs, so the page is complete without script; a paused motion switch is restored before paint.
            If the script bundle never arrives (a failed request, a half-finished upload), the timer shows every reveal after 3s. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${motionScript}${revealFallback}` }} />
        {/* From the dark theme's functions.php: the filter that draws the logo's navy ink in platinum (its gold kept),
            and the three glow orbs drifting behind the page. */}
        <svg className="ga-logo-filter" aria-hidden="true" width="0" height="0">
          <defs>
            <filter id="ga-logo-platinum" colorInterpolationFilters="sRGB">
              <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -12 0 12 0 0" result="navy" />
              <feFlood floodColor="#e8edf8" result="platinum" />
              <feComposite in="platinum" in2="navy" operator="in" />
              <feComposite in2="SourceGraphic" operator="atop" />
            </filter>
          </defs>
        </svg>
        <div className="ga-glow" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppLink />
        <Effects />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
