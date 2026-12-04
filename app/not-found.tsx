import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** The 404 page (out/404.html; .htaccess serves it for any missing address). */
export default function NotFound() {
  return (
    <section className="ga-sec" style={{ "--pt": "120px", "--pb": "120px" } as CSSProperties} aria-labelledby="nf-title">
      <div className="ga-row">
        <div className="ga-col">
          <p className="ga-eyebrow">Error 404</p>
          <h1 id="nf-title" style={{ fontSize: 40 }}>
            Page not found
          </h1>
          <div className="ga-divider" />
          <div className="ga-text">
            <p>The page you asked for is not here. It may have moved when the site was rebuilt.</p>
          </div>
          <div className="ga-btn-wrap">
            <Link className="ga-btn" href="/">
              Go to the home page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
