import { Fragment, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Boxes, Cpu, Flame, GraduationCap, Pickaxe, Sprout, Star } from "lucide-react";
import { type Block, type Call, type Hero, type NewProduct, contact, contactForm, newProducts, pageSections, plain, slugify, texturize } from "@/content";
import { HomeHero } from "./home-hero";
import { PageHero } from "./page-hero";
import { Marquee3D } from "./marquee-3d";
import { Star as StarMark } from "./fx";
import { Photo } from "./photo";
import { ContactForm } from "./contact-form";

/*
 * Renders a page from the section list the WordPress site was generated from (content/commodities.json),
 * mirroring ../templates/generate.js: each Elementor section becomes a .ga-sec with its padding, its boxed
 * row and its columns, so every page keeps the WordPress structure and the client's words. Every page opens
 * with the demo's hero instead of its WordPress banner (Home: the video hero; inner pages: the page hero),
 * and on Business Verticals each category's new products follow its rows.
 */

type Pad = { t: "PAD"; a: number[] };
type Widget = { t: string; a: unknown[] };
type Item = { icon: string; title: string; text?: string; photo?: string; person?: boolean; cardClass?: string };

const vars = (v: Record<string, string>) => v as CSSProperties;
/** Elementor padding: PAD(top, bottom, left/right = 24). */
const pad = (p: Pad | undefined, fallback: number[] = [90, 90]) => {
  const [t, b, lr = 24] = p?.a ?? fallback;
  return vars({ "--pt": `${t}px`, "--pb": `${b}px`, "--plr": `${lr}px` });
};
const width = (w: number) => vars({ "--w": `${w}%` });
const bandOf = (light?: boolean, dark?: boolean) => (dark ? "ga-section-dark" : light ? "ga-section-light" : "");

const HALF = "(max-width: 767px) 100vw, 45vw";
const FULL = "(max-width: 1440px) 100vw, 1360px";
const THIRD = "(max-width: 767px) 100vw, (max-width: 921px) 50vw, 33vw";

function Cta({ text, link }: { text: string; link: string }) {
  return (
    <div className="ga-btn-wrap">
      {link.startsWith("http") ? (
        <a className="ga-btn" href={link} target="_blank" rel="noopener">
          {text}
        </a>
      ) : (
        <Link className="ga-btn" href={link}>
          {text}
        </Link>
      )}
    </div>
  );
}

/* ---------- Section presets (generate.js: hero, block, quoteBand, iconGrid, portraitBlock, pillarsSection) ---------- */

/** Each inner page's hero as on the demo (../site/app/<page>/page.tsx): its photo and its button. */
const HEROES: Record<string, { photo?: string; text: string; href: string }> = {
  "the-group": { photo: "contact-05.jpg", text: "Send an enquiry", href: "/contact/" },
  "corporate-profile": { photo: "contact-02.jpg", text: "Send an enquiry", href: "/contact/" },
  "why-gazmin": { photo: "group-05.jpg", text: "Send an enquiry", href: "/contact/" },
  "business-verticals": { text: "Send an enquiry", href: "/contact/" },
  careers: { photo: "contact-01.jpg", text: "Apply today", href: "#apply" },
  contact: { photo: "contact-03.jpg", text: "Send an enquiry", href: "#enquiry-form" },
};

/** The demo's wall photos (../site/content/index.ts commodityPhotos): a stronger photo for eight commodities, the WordPress one for the rest. */
const WALL_PHOTOS: Record<string, string> = {
  wheat: "comm-wheat-03.jpg",
  soybeans: "comm-soybeans-02.jpg",
  cocoa: "comm-cocoa-02.jpg",
  nuts: "comm-nuts-03.jpg",
  spices: "comm-spices-03.jpg",
  "edible-industrial-oils": "comm-oils-02.jpg",
  "animal-feed-maize-soy-meal": "comm-feed-02.jpg",
  npk: "comm-npk-02.jpg",
};

/** An inner page's hero: the client's banner title and line (the WordPress banner photo gives way to the demo's). */
function InnerHero({ slug, title, sub }: Hero & { slug: string }) {
  const { photo, text, href } = HEROES[slug];
  const wall = slug === "business-verticals";
  // The banner line joins the four categories with middle dots; the demo sets a gold star between them.
  const line = wall
    ? sub.split(" · ").map((c, i) => (
        <Fragment key={c}>
          {i > 0 && (
            <>
              {" "}
              <StarMark />{" "}
            </>
          )}
          {c}
        </Fragment>
      ))
    : texturize(sub);
  const photos = wall
    ? pageSections(slug)
        .filter((c) => c.t === "block")
        .map((c) => {
          const b = c.a[0] as Block;
          return WALL_PHOTOS[slugify(b.title)] ?? b.img;
        })
    : [];
  return (
    <PageHero title={texturize(title)} sub={line} photo={photo} media={wall ? <Marquee3D photos={photos} /> : undefined}>
      {href.startsWith("#") ? (
        <a className="btn" href={href}>
          {text}
        </a>
      ) : (
        <Link className="btn" href={href}>
          {text}
        </Link>
      )}
    </PageHero>
  );
}

function BlockSection({ b, anchor }: { b: Block; anchor?: string }) {
  const text = (
    <>
      {b.eyebrow && <p className="ga-eyebrow">{b.eyebrow}</p>}
      {b.title && <h2 data-reveal="up">{texturize(plain(b.title))}</h2>}
      <div className="ga-divider" />
      <div className="ga-text" dangerouslySetInnerHTML={{ __html: texturize(b.html) }} />
      {b.cta && <Cta {...b.cta} />}
    </>
  );
  // A commodity photo carries the commodity's name; the other photos are illustrations of the copy beside them.
  const alt = anchor ? plain(b.title).replace(/^\d+\.\s*/, "") : "";
  let row: ReactNode;
  if (b.img && b.imageTop) {
    row = (
      <div className="ga-col">
        <div className="ga-img ga-img--wide" data-reveal="fade">
          <Photo file={b.img} alt={alt} sizes={FULL} />
        </div>
        {text}
      </div>
    );
  } else if (!b.img || b.wide) {
    row = <div className="ga-col">{text}</div>;
  } else {
    const image = (
      <div className="ga-col" style={width(45)} key="img">
        <div className={`ga-img${b.portrait ? " ga-img--portrait" : ""}`} data-reveal="fade">
          <Photo file={b.img} alt={alt} sizes={HALF} />
        </div>
      </div>
    );
    const copy = (
      <div className="ga-col" style={width(55)} key="text">
        {text}
      </div>
    );
    row = b.reverse ? [image, copy] : [copy, image];
  }
  return (
    <section id={anchor} className={`ga-sec ${bandOf(b.light, b.dark)}`} style={pad(undefined)}>
      <div className="ga-row">{row}</div>
    </section>
  );
}

function QuoteBand({ quote, cite, img }: { quote: string; cite: string | null; img?: string }) {
  return (
    <section className={`ga-sec ga-quote-band ga-section-dark${img ? " has-photo" : ""}`} style={pad(undefined, [80, 80])}>
      {img && <Photo className="ga-bg" file={img} sizes="100vw" />}
      {img && <span className="ga-overlay" aria-hidden="true" />}
      <div className="ga-row">
        <div className="ga-col">
          <div className="ga-text">
            <p style={{ textAlign: "center" }} dangerouslySetInnerHTML={{ __html: texturize(quote) }} />
            {cite && (
              <p style={{ textAlign: "center" }}>
                <cite>- {cite}</cite>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const ICONS: Record<string, ReactNode> = {
  "fas fa-microchip": <Cpu aria-hidden="true" />,
  "fas fa-cubes": <Boxes aria-hidden="true" />,
  "fas fa-graduation-cap": <GraduationCap aria-hidden="true" />,
};

function IconGrid({ eyebrow, title, items, perRow = 3, light = true }: { eyebrow?: string; title?: string; items: Item[]; perRow?: number; light?: boolean }) {
  const band = bandOf(light);
  const rows: Item[][] = [];
  for (let i = 0; i < items.length; i += perRow) rows.push(items.slice(i, i + perRow));
  return (
    <>
      <section className={`ga-sec ${band}`} style={pad(undefined, [80, 10])}>
        <div className="ga-row">
          <div className="ga-col">
            {eyebrow && <p className="ga-eyebrow">{eyebrow}</p>}
            {title && <h2 className="ga-center">{title}</h2>}
            <div className="ga-divider" />
          </div>
        </div>
      </section>
      {rows.map((row, r) => (
        <section key={r} className={`ga-sec ${band}`} style={pad(undefined, [15, 15])}>
          <div className="ga-row ga-card-row">
            {row.map((it) => (
              <div key={it.title} className={`ga-col ga-card${it.cardClass ? ` ${it.cardClass}` : ""}`} style={width(Math.floor(100 / perRow))}>
                {it.photo && (
                  <div className="ga-card-photo" data-reveal="fade">
                    <Photo file={it.photo} alt={it.person ? it.title : ""} sizes={THIRD} />
                  </div>
                )}
                {it.person ? (
                  <>
                    <h4 className="ga-team-name">{it.title}</h4>
                    <p className="ga-team-role">{it.text}</p>
                  </>
                ) : (
                  <div className="ga-icon-box">
                    {ICONS[it.icon]}
                    <h4>{texturize(it.title)}</h4>
                    <p>{texturize(it.text ?? "")}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className={`ga-sec ${band}`} style={pad(undefined, [10, 70])} aria-hidden="true" />
    </>
  );
}

function PortraitBlock({ name, role, html, photo, reverse, light }: { name: string; role: string; html: string; photo: string; reverse?: boolean; light?: boolean }) {
  const portrait = (
    <div className="ga-col" style={width(35)} key="photo">
      <div className="ga-portrait" data-reveal="fade">
        <Photo file={photo} alt={name} sizes="300px" />
      </div>
    </div>
  );
  const copy = (
    <div className="ga-col" style={width(65)} key="text">
      <h2 data-reveal="up">{name}</h2>
      <p className="ga-role">{role}</p>
      <div className="ga-divider" />
      <div className="ga-text" dangerouslySetInnerHTML={{ __html: texturize(html) }} />
    </div>
  );
  return (
    <section className={`ga-sec ${bandOf(light)}`} style={pad(undefined)}>
      <div className="ga-row">{reverse ? [copy, portrait] : [portrait, copy]}</div>
    </section>
  );
}

type Member = { name: string; role: string; photo: string };

/** One person: round portrait, name, role (the team card of the WordPress Corporate Profile). */
function TeamCard({ member }: { member: Member }) {
  return (
    <div className="ga-team-card">
      <Photo file={member.photo} alt={member.name} sizes="150px" />
      <h4 className="ga-team-name">{member.name}</h4>
      <p className="ga-team-role">{member.role}</p>
    </div>
  );
}

/** Our Pillars: the quote, then the board on its own row and everyone else in a grid. */
function Pillars({ title, quote, note, board = [], members }: { title: string; quote: string; note?: string; board?: Member[]; members: Member[] }) {
  return (
    <>
      <section className="ga-sec ga-section-dark" style={pad(undefined, [80, 20])}>
        <div className="ga-row">
          <div className="ga-col">
            <h2 className="ga-center">{title}</h2>
            <div className="ga-pillars-quote">
              <p>{texturize(quote)}</p>
            </div>
            <div className="ga-pillars-star" aria-hidden="true">
              <Star fill="currentColor" />
            </div>
          </div>
        </div>
      </section>
      <section className="ga-sec ga-section-dark" style={pad(undefined, [30, 30])}>
        <div className="ga-row">
          <div className="ga-col">
            {board.length > 0 && (
              <ul className="ga-team-board">
                {board.map((m) => (
                  <li key={m.name}>
                    <TeamCard member={m} />
                  </li>
                ))}
              </ul>
            )}
            <ul className="ga-team-grid">
              {members.map((m) => (
                <li key={m.name}>
                  <TeamCard member={m} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="ga-sec ga-section-dark" style={pad(undefined, [0, 70])}>
        <div className="ga-row">
          <div className="ga-col">
            {note && (
              <div className="ga-pillars-note">
                <p>
                  <em>{texturize(note)}</em>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Plain sections: columns of widgets ---------- */

const IMAGE_CLASSES: Record<string, string> = {
  "ga-img-frame": "ga-img",
  "ga-img-wide": "ga-img--wide",
  "ga-img-closing": "ga-img--closing",
  "ga-img-portrait": "ga-img--portrait",
};

function WidgetView({ w }: { w: Widget }) {
  const [a0, a1, a2, a3] = w.a as [unknown, unknown, unknown, unknown];
  switch (w.t) {
    case "eyebrow":
      return <p className="ga-eyebrow">{a0 as string}</p>;
    case "heading": {
      const Tag = ((a1 as string) || "h2") as "h2" | "h3";
      const align = (a3 as { align?: string } | undefined)?.align;
      return (
        <Tag className={(a2 as string) || undefined} style={align ? { textAlign: align as CSSProperties["textAlign"] } : undefined}>
          {texturize(plain(a0 as string))}
        </Tag>
      );
    }
    case "divider":
      return <div className="ga-divider" />;
    case "text":
      if (a1 === "ga-anchor-nav") {
        return <nav className="ga-anchor-nav" aria-label="Business verticals" dangerouslySetInnerHTML={{ __html: (a0 as string).replace(/^<p[^>]*>|<\/p>$/g, "") }} />;
      }
      return <div className={`ga-text${a1 ? ` ${a1}` : ""}`} dangerouslySetInnerHTML={{ __html: texturize(a0 as string) }} />;
    case "image": {
      const cls = ((a1 as string) || "ga-img-frame").split(" ").map((c) => IMAGE_CLASSES[c] ?? c).join(" ");
      return (
        <div className={cls} data-reveal="fade">
          <Photo file={a0 as string} sizes={cls.includes("--closing") ? FULL : HALF} />
        </div>
      );
    }
    case "widget":
      return <span id={(a1 as { anchor: string }).anchor} className="ga-anchor" />;
    case "shortcode":
      return <ContactForm fields={contactForm.fields} submitText={contactForm.submitText} email={contact.email} />;
    case "googleMap":
      return (
        <div className="ga-map">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(a0 as string)}&t=m&z=15&output=embed&iwloc=near`}
            title="Map: Grosvenor Business Bay Tower, Business Bay, Dubai"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* The dark theme adds this under every map (functions.php). */}
          <a className="ga-map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a0 as string)}`} target="_blank" rel="noopener">
            Open in Google Maps <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      );
    default:
      throw new Error(`No renderer for widget "${w.t}"`);
  }
}

function PlainSection({ settings, columns }: { settings: { css_classes?: string; padding?: Pad }; columns: Widget[] }) {
  // The Contact hero's button jumps to the section that holds the form.
  const form = columns.some((col) => (col.a[1] as Widget[]).some((w) => w.t === "shortcode"));
  return (
    <section id={form ? "enquiry-form" : undefined} className={`ga-sec ${settings.css_classes ?? ""}`} style={pad(settings.padding)}>
      <div className="ga-row">
        {columns.map((col, i) => {
          const [size, widgets] = col.a as [number, Widget[]];
          return (
            <div key={i} className="ga-col" style={width(size)}>
              {widgets.map((w, j) => (
                <WidgetView key={j} w={w} />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- New products (Business Verticals) ---------- */

const PLACEHOLDER_ICON: Record<string, ReactNode> = {
  fertilizers: <Sprout aria-hidden="true" />,
  "oil-gas": <Flame aria-hidden="true" />,
  metals: <Pickaxe aria-hidden="true" />,
};

function ProductGrid({ items, light }: { items: NewProduct[]; light: boolean }) {
  return (
    <section className={`ga-sec ${bandOf(light)}`} style={pad(undefined, [60, 60])}>
      <div className="ga-products">
        {items.map((p) => (
          <article key={p.slug} id={p.slug} className="ga-card ga-product" data-status={p.status}>
            {p.img ? (
              <div className="ga-product-photo">
                <Photo file={p.img} alt={p.name} sizes={THIRD} />
              </div>
            ) : (
              <div className="ga-product-photo ga-product-photo--empty">
                {PLACEHOLDER_ICON[p.category]}
                <span>Photo to follow</span>
              </div>
            )}
            <div className="ga-product-body">
              <h3>
                {p.name}
                {p.sub && <small>{p.sub}</small>}
              </h3>
              <p>{p.blurb}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- The page ---------- */

function Section({ call, anchor }: { call: Call; anchor?: string }) {
  const [a0, a1, a2] = call.a as [unknown, unknown, unknown];
  switch (call.t) {
    case "sliderHero":
      return <HomeHero />;
    case "block":
      return <BlockSection b={a0 as Block} anchor={anchor} />;
    case "quoteBand":
      return <QuoteBand quote={a0 as string} cite={(a1 as string | null) ?? null} img={(a2 as { img?: string } | undefined)?.img} />;
    case "iconGrid":
      return <IconGrid {...(a0 as { items: Item[] })} />;
    case "portraitBlock":
      return <PortraitBlock {...(a0 as { name: string; role: string; html: string; photo: string })} />;
    case "pillarsSection":
      return <Pillars {...(a0 as { title: string; quote: string; board?: Member[]; members: Member[] })} />;
    case "section":
      return <PlainSection settings={a0 as { css_classes?: string; padding?: Pad }} columns={a1 as Widget[]} />;
    default:
      throw new Error(`No renderer for section "${call.t}"`);
  }
}

const categoryOf = (call: Call) => JSON.stringify(call.a).match(/"menu-anchor",\{"anchor":"([^"]+)"\}/)?.[1];

/** Every section of a WordPress page, in order. */
export function PageSections({ slug }: { slug: string }) {
  const calls = pageSections(slug);
  const verticals = slug === "business-verticals";
  const out: ReactNode[] = [];
  let category: string | undefined;
  let lastLight = false;
  // After a category's last commodity row, its new products, on the band the rows would alternate to next.
  const flush = () => {
    const items = newProducts.filter((p) => p.category === category);
    if (items.length) out.push(<ProductGrid key={`products-${category}`} items={items} light={!lastLight} />);
  };
  calls.forEach((call, i) => {
    if (verticals && call.t === "section" && categoryOf(call)) {
      flush();
      category = categoryOf(call);
    }
    if (call.t === "hero") {
      out.push(<InnerHero key={i} slug={slug} {...(call.a[0] as Hero)} />);
      return;
    }
    if (call.t === "block") lastLight = !!(call.a[0] as Block).light;
    const title = call.t === "block" ? (call.a[0] as Block).title : "";
    // Business Verticals entries carry their own anchors; the Careers hero's button jumps to "Apply Today".
    const anchor = verticals && title ? slugify(title) : slug === "careers" && /^Apply Today/.test(title) ? "apply" : undefined;
    out.push(<Section key={i} call={call} anchor={anchor} />);
  });
  if (verticals) flush();
  return <>{out}</>;
}
