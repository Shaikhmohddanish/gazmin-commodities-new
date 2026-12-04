import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter, WhatsAppLink } from "@/components/site-footer";
import { Effects } from "@/components/effects";
import { Cursor } from "@/components/cursor";
import { motionScript } from "@/components/motion-key";
import { JsonLd, organization, website } from "@/components/json-ld";
import { SITE_URL } from "@/content";

// The WordPress theme's faces (functions.php): Playfair Display for headings, DM Sans for the interface.
// Body copy is Times New Roman, a system face, as on the WordPress site. The hero adds League Spartan.
const heading = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "GazMin Commodities", template: "%s | GazMin Commodities" },
  description:
    "GazMin Commodities, Business Bay, Dubai: a trusted international supplier of strategic commodities to governments and industrial clients.",
  applicationName: "GazMin Commodities",
  robots: { index: true, follow: true },
  appleWebApp: { capable: true, title: "GazMin", statusBarStyle: "default" },
};

const revealFallback = `setTimeout(function(){if(!document.documentElement.classList.contains("fx-ready"))document.querySelectorAll("[data-reveal]").forEach(function(e){e.classList.add("is-in")})},3000);`;

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: Next 16 turns smooth scrolling off during route changes only when asked, so a new page opens at its top at once.
    <html lang="en" className={`${heading.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Reveals hide only once this runs, so the page is complete without script; a paused motion switch is restored before paint.
            If the script bundle never arrives (a failed request, a half-finished upload), the timer shows every reveal after 3s. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${motionScript}${revealFallback}` }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppLink />
        <Effects />
        <Cursor />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
