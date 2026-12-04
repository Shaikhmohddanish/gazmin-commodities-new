import type { CSSProperties } from "react";
import Link from "next/link";
import { League_Spartan } from "next/font/google";
import { block, paragraphs, verticals } from "@/content";
import { VideoLoop } from "./video-loop";
import { TradeMap } from "./trade-map";
import { Dust, Marquee, Spotlight, Words } from "./fx";

// The demo hero's display face, loaded only on the page that shows the hero.
const display = League_Spartan({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-league-spartan", display: "swap" });

const stagger = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * The Home hero and its commodity ticker, as the client saw them on the demo site
 * (site/app/page.tsx:64-94): the harvest video, the gold beam and motes, the rising title with
 * its glinting phrase, and the trade map that turns into the 3D globe. It takes the place of the
 * WordPress slider (the Home page's first section).
 */
export function HomeHero() {
  const theGroup = block("home", "Part of GazMin International");
  // Two ticker rows of similar length: Agri and Fertilizers, then Oil & Gas and Metals.
  const groups = verticals();
  const ticker = [groups.slice(0, 2), groups.slice(2)].map((row) => row.flatMap((g) => g.names));

  return (
    <div className={`home-hero ${display.variable}`}>
      <link rel="preload" as="image" href="/media/hero-harvest-poster.webp" fetchPriority="high" />

      <section className="hero" aria-labelledby="hero-title" data-loop>
        <VideoLoop poster="/media/hero-harvest-poster.webp" webm="/media/hero-harvest.webm" mp4="/media/hero-harvest.mp4" />
        <Spotlight />
        <Dust />
        <div className="container hero__content">
          <div className="hero__text">
            <h1 id="hero-title">
              <Words text="Assured, long-term access to" />{" "}
              <span className="hero__accent">
                <Words text="essential resources" start={4} />
              </span>
            </h1>
            <p className="hero__lede" style={stagger(6)}>
              GazMin Commodities is a trusted international supplier of strategic commodities.
            </p>
            <div className="hero__actions" style={stagger(7)}>
              <Link className="btn" href="/contact/">
                Send an enquiry
              </Link>
              <Link className="btn btn--quiet" href="/business-verticals/">
                See what we trade
              </Link>
            </div>
          </div>
          <TradeMap id="home-map" className="glass hero__map" caption={paragraphs(theGroup.html)[1]} />
        </div>
      </section>

      <Marquee rows={ticker} />
    </div>
  );
}
