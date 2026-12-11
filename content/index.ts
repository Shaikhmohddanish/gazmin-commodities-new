// Read access to the client's copy (content/commodities.json, ported verbatim from the docx-verified
// WordPress manifest, ../templates/data/commodities/manifest.js, by ../site/scripts/port-content.mjs).
// Every page renders the same section list the WordPress site was generated from. Lookups throw at
// build time, so a renamed block fails the build instead of shipping an empty section.
import type { Metadata } from "next";
import data from "./commodities.json";
import newProductData from "./new-products.json";
import team from "./team.json";

export type Call = { t: string; a: unknown[] };
type Page = { slug: string; title: string; sections: Call[] };

export type Block = {
  eyebrow?: string;
  title: string;
  html: string;
  img?: string;
  cta?: { text: string; link: string };
  reverse?: boolean;
  light?: boolean;
  dark?: boolean;
  wide?: boolean;
  imageTop?: boolean;
  portrait?: boolean;
};

export const contactForm = data.forms.contact;

/** The live address (the WordPress theme's Theme URI): canonical links, the sitemap and share cards. */
export const SITE_URL = "https://gazmincommodity.com";

/**
 * A page's search and share metadata: title, description, canonical address, and the Open
 * Graph and X cards (Next replaces, not merges, these per page, so each page gets all of them).
 */
export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const shareTitle = title ? `${title} | GazMin Commodities` : "GazMin Commodities";
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: "GazMin Commodities: assured, long-term access to essential resources" };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "GazMin Commodities", locale: "en_US", url: path, title: shareTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image.url] },
  };
}

/** A meta description: the client's words, cut at a word boundary near 158 characters. */
export function describe(text: string, max = 158): string {
  const plainText = text.replace(/[“”"]/g, "").replace(/\s+/g, " ").trim();
  if (plainText.length <= max) return plainText;
  return plainText.slice(0, plainText.lastIndexOf(" ", max - 1)).replace(/[,;:\-–]+$/, "") + "…";
}

/** Contact facts, as the client supplied them for the WordPress footer (themes/gazmin-commodities/footer.php). */
export const contact = {
  phones: ["+971 4 240 7778", "+971 4 835 0458"],
  email: "commodity@gazminintl.com",
  whatsapp: "97142407778",
  footerLine:
    "A trusted international supplier of strategic commodities - serving governments and industrial clients with assured, long-term access to essential resources.",
};

/** The WordPress primary menu (also the footer's "Browse" list). */
export const menu = [
  { href: "/", label: "Home" },
  { href: "/the-group/", label: "The Group" },
  { href: "/corporate-profile/", label: "Corporate Profile" },
  { href: "/why-gazmin/", label: "Why GazMin" },
  { href: "/business-verticals/", label: "Business Verticals" },
  { href: "/careers/", label: "Careers" },
  { href: "/contact/", label: "Contact" },
];

// Two corrections to the ported copy, kept here so commodities.json stays a faithful port:
// - the Metals block ended with our own placeholder line, untrue now that twelve metals are listed;
// - the WordPress Why GazMin page showed steel coils under Agriculture and a seedling under Industry.
const AGENCY_NOTE = /<p><em>Detailed product write-ups for this vertical are being finalized and will be published shortly\.<\/em><\/p>/;
const IMAGE_FIXES: Record<string, string> = {
  "Food Grains, Edible Oils & Fertilisers": "why-04.jpg",
  "Construction & Industrial Materials": "why-03.jpg",
};

// Corporate Profile's Our Pillars listed only the two principals, under a note that profiles would follow.
// At the client's request it now carries the team from gazminintl.com/who-we-are/ (team.json): the board
// on its own row, then everyone else. The note goes, since the profiles are here.
function corrected(call: Call): Call {
  if (call.t === "pillarsSection") {
    const { title, quote } = call.a[0] as { title: string; quote: string };
    return { ...call, a: [{ title, quote, board: team.board, members: team.members }, ...call.a.slice(1)] };
  }
  if (call.t !== "block") return call;
  const b = call.a[0] as Block;
  const fixed = { ...b, html: b.html.replace(AGENCY_NOTE, ""), img: IMAGE_FIXES[b.title] ?? b.img };
  return { ...call, a: [fixed, ...call.a.slice(1)] };
}

/** A page's sections, in the order WordPress rendered them. */
export function pageSections(slug: string): Call[] {
  const page = (data.pages as Page[]).find((p) => p.slug === slug);
  if (!page) throw new Error(`No page "${slug}" in commodities.json`);
  return page.sections.map(corrected);
}

/** A text block by its exact title. */
export function block(slug: string, title: string): Block {
  const call = pageSections(slug).find((c) => c.t === "block" && (c.a[0] as Block).title === title);
  if (!call) throw new Error(`No block "${title}" on ${slug}`);
  return call.a[0] as Block;
}

/** Every text block on a page, in page order. */
export function blocks(slug: string): Block[] {
  return pageSections(slug)
    .filter((c) => c.t === "block")
    .map((c) => c.a[0] as Block);
}

/** Quote bands in page order: the quote and its attribution, when the copy gives one. */
export function quotes(slug: string): { text: string; by: string | null }[] {
  return pageSections(slug)
    .filter((c) => c.t === "quoteBand")
    .map((c) => ({ text: c.a[0] as string, by: (c.a[1] as string | null) ?? null }));
}

export type Hero = { title: string; sub: string; image: string };

/** An inner page's banner: the client's title, its line under it, and the photo the WordPress page used. */
export function hero(slug: string): Hero {
  const call = pageSections(slug).find((c) => c.t === "hero");
  if (!call) throw new Error(`No hero on ${slug}`);
  return call.a[0] as Hero;
}

/** A URL-safe anchor from a commodity title: "14. Potash (KCl - …)" becomes "potash-kcl-…". */
export function slugify(title: string): string {
  return title
    .replace(/^\d+\.\s*/, "")
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type NewProduct = {
  category: string;
  slug: string;
  name: string;
  sub: string | null;
  blurb: string;
  img: string | null;
  photo: { kind: "stand-in" | "placeholder" | "licensed"; source: string | null };
  status: "draft" | "approved";
};

/** The 24 products from the client's new list, with our draft copy (content/new-products.json). */
export const newProducts = newProductData.products as NewProduct[];

export type Vertical = { id: string; title: string; names: string[] };

/**
 * Business Verticals in page order: each category (its anchor and heading) with every product name
 * under it, the existing commodities first, then the new products.
 */
export function verticals(): Vertical[] {
  const groups: Vertical[] = [];
  for (const call of pageSections("business-verticals")) {
    if (call.t === "section") {
      const flat = JSON.stringify(call.a);
      const anchor = flat.match(/"menu-anchor",\{"anchor":"([^"]+)"\}/);
      const heading = flat.match(/"heading","a":\["([^"]+)","h2","ga-cat-label"/);
      if (anchor && heading) groups.push({ id: anchor[1], title: plain(heading[1]), names: [] });
    } else if (call.t === "block" && groups.length) {
      const bare = (call.a[0] as Block).title.replace(/^\d+\.\s*/, "");
      groups[groups.length - 1].names.push(bare.replace(/\s*\(.*\)$/, ""));
    }
  }
  for (const g of groups) g.names.push(...newProducts.filter((p) => p.category === g.id).map((p) => p.name));
  return groups;
}

/**
 * WordPress's wptexturize, the parts the client's copy needs: curly quotes and apostrophes, spaced en
 * dashes, ellipses. The WordPress site showed the copy this way ("GazMin – a leading…"). Only text
 * between tags is touched, never attributes.
 */
export function texturize(html: string): string {
  return html
    .split(/(<[^>]*>)/)
    .map((part) =>
      part.startsWith("<")
        ? part
        : part
            .replace(/---/g, "—")
            .replace(/ -- /g, " — ")
            .replace(/--/g, "–")
            .replace(/ - /g, " – ")
            .replace(/\.\.\./g, "…")
            .replace(/(^|[\s([{—–])"/g, "$1“")
            .replace(/"/g, "”")
            .replace(/(^|[\s([{—–])'/g, "$1‘")
            .replace(/'/g, "’"),
    )
    .join("");
}

const entities: Record<string, string> = { "&amp;": "&", "&nbsp;": " ", "&#039;": "’", "&quot;": "”" };
export const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&[#\w]+;/g, (e) => entities[e] ?? e).trim();

/** Paragraph texts of a block, entities decoded. */
export function paragraphs(html: string): string[] {
  return [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => plain(m[1]));
}

/**
 * The first sentence of the first paragraph, verbatim. A sentence ends at . ! or ?
 * followed by a capital or an opening quote, so "Dubai, U.A.E. - we" is not cut.
 */
export function firstSentence(html: string): string {
  const text = paragraphs(html)[0] ?? "";
  const match = text.match(/^[\s\S]*?[.!?](?=\s+[A-Z“"(]|$)/);
  return (match ? match[0] : text).trim();
}
