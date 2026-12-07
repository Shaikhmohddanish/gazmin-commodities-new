# GazMin Commodities: client site

The site the client chose: the look of the **dark-review WordPress Commodities theme** (v4.0.1, "dark glass"), with **every page opening with the demo's hero** (`../site`, the Next.js showcase, which stays untouched), and **24 new products** on Business Verticals.

The first version, the light WordPress theme with the demo's hero on Home only, is the first commit (`4eaca9f`), if it is ever wanted again.

Like the demo it is a static site: Next.js 16 with `output: "export"` writes plain HTML, CSS and JS to `out/` for the client's cPanel host. The contact form posts to one PHP file, `public/contact.php`.

## Commands

```bash
npm install
npm run dev               # http://localhost:3000
npm run build             # writes out/ (upload this)
npm run lint
node scripts/media.mjs    # product photos: media-src/products/<slug>.jpg -> public/media/prod-<slug>-800|1600.webp
```

## How it is built

| What | Where |
|---|---|
| Every page, section by section | `components/sections.tsx` renders `content/commodities.json` in the order the WordPress pages were generated (it mirrors `../templates/generate.js`) |
| The client's copy | `content/commodities.json`, a verbatim port of `../templates/data/commodities/manifest.js` (made by `../site/scripts/port-content.mjs`), read through `content/index.ts` |
| WordPress look | `app/wp.css`: the dark-review theme (`../themes/gazmin-commodities/`, uncommitted in the WordPress folder and packaged as `../dist/gazmin-commodities-dark-review-4.0.1.zip`) as plain CSS, `ga-` class names kept. `app/layout.tsx` adds the theme's drifting background glow and the filter that draws the logo's navy in platinum (both from its `functions.php`) |
| Header, footer, WhatsApp button | `components/site-header.tsx`, `components/site-footer.tsx` |
| Home hero and ticker | `components/home-hero.tsx` with the demo's `video-loop`, `trade-map`, `globe`, `globe-scene` and `motion` components copied unchanged, and `fx` and `effects` adapted (unused effects removed, ticker speed, reveal fallback) |
| Inner-page heroes | `components/page-hero.tsx`, and on Business Verticals the photo wall `components/marquee-3d.tsx`, both from the demo; each page's photo and button are set in `HEROES` in `components/sections.tsx` |
| Hero styles | `app/hero.css` (scoped with `:where(.home-hero, .page-hero)`), tokens in `app/tokens.css` |
| New products | `content/new-products.json`, shown as cards after each category's rows |
| Contact form | `components/contact-form.tsx` (WPForms layout) and `public/contact.php` |
| SEO | `pageMeta()` in `content/index.ts`, `app/sitemap.ts`, `app/robots.ts`, `components/json-ld.tsx` |

Page URLs keep the WordPress slugs (`/the-group/`, `/business-verticals/`).

### Changes from the WordPress site, on purpose

- **Every page opens with the demo's hero**, in place of WordPress's slider and photo banners:
  - Home: the video hero (rising title, gold beam and motes, trade map that turns into a 3D globe, Pause motion) and its commodity ticker. The slider's four statements, which lived in the theme's `functions.php`, are gone, as on the demo. The globe draws on the everyday graphics chip (`components/globe-scene.tsx`); the demo asks for the high-performance one, which on laptops with two graphics chips freezes the page for about 0.7 s as the globe starts.
  - The inner pages: the demo's page heroes, with its Dubai skyline photos, and on Business Verticals its 3D wall of commodity photos, under each page's own WordPress title and line. Their photos fade in without the demo's slow zoom.
- **No cursor effects.** The demo's gold cursor dot, the disc that swelled over the Home headline and the hero buttons' pull toward the pointer were removed at the client's request.
- **Quicker entrance motion.** Headings and photos settle in 0.6 s and start just before they reach the screen, so they are in place as you scroll to them. Elementor takes 1–1.2 s and starts once a block is 10% up the screen, which made content trail the scroll. The timings are in `app/wp.css` and `components/effects.tsx` if WordPress's are wanted back.
- **Business Verticals** lists 44 products: the 20 WordPress rows, then each category's new products as cards.
- **Corrections in `content/index.ts`**, so `commodities.json` stays a faithful port:
  - the agency line "Detailed product write-ups … will be published shortly" is dropped from the Metals entry;
  - the two swapped Why GazMin photos are put back the right way round.
- **Small differences from the dark theme:**
  - no real backdrop blur: the theme allows a 24px blur on at most three panels above 1024px, while here every glass surface is its translucent fill, as the theme already shows on tablets and phones;
  - the Pause motion switch also stops the background glow (on WordPress only the reduced-motion setting does);
  - the menu button is a 44px target at every width (36px on WordPress between 768 and 921px), and the contact form's button is 44px tall on desktop too (41px);
  - on phones the category bar itself sticks under the header, where WordPress fixes a copy of it once the original scrolls away; they look the same.

The fixes listed in `../verify/DEFECTS.md` (contrast, 3:1 field borders, 44px fields, a 14px disclaimer, decorative glyphs hidden from screen readers, anchor jumps that clear the header, crops that hold on narrow screens) are already part of the dark theme, so they are not differences any more.
- **WordPress typography is kept:** curly quotes and spaced en dashes (`texturize()` in `content/index.ts`).

## New products (draft until the client approves)

`content/new-products.json` holds the 24 products from the client's *New products to be added.docx*, with our draft descriptions (`status: "draft"`). The drafts describe the product only (what it is, common grades, typical uses) and make no claims about GazMin's business.

Photos:
- **Stand-ins (6 products):** one of the client's own photos.
- **No photo yet (18 products):** a navy "Photo to follow" tile.

To add a licensed photo:
1. Put it at `media-src/products/<slug>.jpg`.
2. Run `node scripts/media.mjs`.
3. Set the product's `img` to `prod-<slug>` and `photo` to its source and licence.

The slots are listed in `content/shotlist.md` (28-51).

Waiting on the client (all asked in `docs/new-products-review.docx`, built by `npm run review-sheet`):
- approval of the 24 drafts;
- the third category's name ("Material Construction" in their list, "Metals & Construction Materials" on the site);
- whether to keep the Cement / Steel Bars / Copper Cathode entry;
- Fertilizers or Fertilisers;
- numbering the new fertilisers 18-21;
- Kerosene beside "Diesel (EN590) and Jet Fuel";
- the overlap with the sister company GazMin Oils & Minerals, whose Home page entry already names crude oil, natural gas and several ores;
- the leadership title: "Ashok Sagar, Founder & Chairman" (Home) or "Ashok K Sagar, Founder & Executive Chairman" (Corporate Profile).

## Before go-live

- No product in `content/new-products.json` still has `status: "draft"`, and none still uses a stand-in or the "Photo to follow" tile; every photo's source and licence is recorded.
- `contact.php` has a real `FROM` mailbox, SPF and DKIM pass, and a test enquiry from `/contact/` arrives.
- A staging copy is kept out of search engines (password-protected, or a `noindex` robots rule), since its canonical links point at the live address.
- The site has been tried on a real phone, upright and sideways.

## Upload to cPanel

1. `npm run build`.
2. Upload everything inside `out/`, including the hidden `.htaccess` and `contact.php`.
3. In `contact.php`, set `FROM` to a mailbox on the site's own domain and run cPanel > Email Deliverability (SPF, DKIM). Send a test from `/contact/` before go-live.
4. Submit `https://gazmincommodity.com/sitemap.xml` in Google Search Console. The address is `SITE_URL` in `content/index.ts`.

## Checks

Serve `out/` with a server that answers byte ranges (the hero video needs them). The WordPress verification harness in `../verify` works against it: its reports land in `../verify/baseline/*.client.json`.

```bash
cd ../verify
GA_BASE=http://127.0.0.1:4300 GA_TAG=client python3 content_audit.py   # client copy present on every page
GA_BASE=http://127.0.0.1:4300 GA_TAG=client node contrast.js           # WCAG text and control contrast
GA_BASE=http://127.0.0.1:4300 GA_TAG=client node mobileaudit.js        # phones: text size, tap targets, overflow, menu
```

`align.js`, `sticky.js` and `variants.js` look for Elementor's markup and do not apply here.

Results on 2026-12-05:
- **Content audit:** 210 of 212 client passages present, all verbatim. The two misses are production notes in the Word files.
- **Contrast:** passes on all 7 pages at 1440px and 390px. On Home it also lists two advisory "over image" samples: the hero's gold phrase is a gradient behind transparent text, which the script reads as invisible.
- **Mobile audit:** passes. The menu covers 72% of the screen with a 44x44 button. Its notes about an `i` element past the right edge are the background glow orbs, which overhang on purpose; the page never scrolls sideways.
- **Visual check against the dark theme:** its 7 pages were captured from the WordPress preview (`docker compose up -d db_commodities wp_commodities` in `..`, then `GA_TAG=dark-review node shots.js` in `../verify`) into `../verify/shots/dark-review/`. With both sites' heroes cut out, and the new product grids, every page is within 1% of the WordPress page's height at 1440, 768 and 390px. Seen side by side: all 7 pages at 1440px; all but Business Verticals at 390px (its phone layout was checked in the browser); Home, Contact and Business Verticals at 768px; and the open phone menu.
- **Hero check:** the Home hero compared with the demo at 1440, 1024 and 390px, and the inner heroes at 1440 and 390px. Pause motion, reduced motion and pages without script were all checked.
- **Behaviour:** the phone menu closes on any navigation and on Escape and scrolls when the screen is short; under reduced motion nothing waits to slide in; without the script bundle every heading and photo still shows.
- **Smoothness** (real Chrome with the GPU on a 2019 MacBook Pro, 1440×900 at 2x, each page wheel-scrolled top to bottom at 2000 px/s, Chrome's own frame records): no dropped frames on any page, apart from one on Contact while scrolling over the Google map. A fresh load of Home no longer freezes as the globe starts: the longest block on the page fell from 0.79–0.82 s to 0.15 s, and dropped frames in the first 5 s from 53–56 to 17–19 (the site's simple 404 page drops about 9 while it loads). The dev server (`npm run dev`) runs slower than this build; judge smoothness on `out/`.
# gazmin-commodities-new
