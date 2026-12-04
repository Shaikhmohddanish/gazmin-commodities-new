# GazMin Commodities: client site

The site the client chose: the look of the **light WordPress Commodities theme**, opening with the **Home hero from the demo** (`../site`, the Next.js showcase, which stays untouched), and **24 new products** on Business Verticals.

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
| WordPress look | `app/wp.css`: the committed light theme (`git -C .. show HEAD:themes/gazmin-commodities/style.css`) as plain CSS, `ga-` class names kept |
| Header, footer, WhatsApp button | `components/site-header.tsx`, `components/site-footer.tsx` |
| Home hero and ticker | `components/home-hero.tsx` with the demo's `video-loop`, `trade-map`, `globe`, `globe-scene` and `motion` components copied unchanged, and `fx` and `effects` adapted (unused effects removed, ticker speed, reveal fallback); styles in `app/hero.css` (scoped with `:where(.home-hero)`), tokens in `app/tokens.css` |
| Desktop cursor | `components/cursor.tsx`: the demo's gold cursor, active only over the hero |
| New products | `content/new-products.json`, shown as cards after each category's rows |
| Contact form | `components/contact-form.tsx` (WPForms layout) and `public/contact.php` |
| SEO | `pageMeta()` in `content/index.ts`, `app/sitemap.ts`, `app/robots.ts`, `components/json-ld.tsx` |

Page URLs keep the WordPress slugs (`/the-group/`, `/business-verticals/`).

### Changes from the WordPress site, on purpose

- **Home** opens with the demo's hero (video, rising title, gold beam and motes, trade map that turns into a 3D globe, Pause motion) and its commodity ticker, in place of the WordPress slider. The slider's four statements, which lived in the theme's `functions.php`, are gone, as on the demo.
- **Business Verticals** lists 44 products: the 20 WordPress rows, then each category's new products as cards.
- **Corrections in `content/index.ts`**, so `commodities.json` stays a faithful port:
  - the agency line "Detailed product write-ups … will be published shortly" is dropped from the Metals entry;
  - the two swapped Why GazMin photos are put back the right way round.
- **Image crops hold on tablets and phones** (`../verify/DEFECTS.md` D1). WordPress forced every crop to 16:10 below 922px, which cut into the head in the leadership portrait on The Group.
- **Accessibility fixes** from `../verify/DEFECTS.md`:
  - gold text darkened to pass 4.5:1;
  - form borders at 3:1 and fields 44px tall;
  - a readable disclaimer;
  - decorative footer glyphs hidden from screen readers;
  - anchor jumps clear the sticky header;
  - the menu button is navy, not Astra blue.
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
- **Contrast:** passes on all 7 pages at 1440px and 390px.
- **Mobile audit:** passes. The menu covers 81% of the screen with a 44x44 button.
- **Visual check against `../verify/shots/light/`:** all 7 pages at 1440, 768 and 390px, side by side (Business Verticals with the new product grids cut out, so its rows line up). The only differences are the deliberate ones above, plus one: the contact form's fields go full width below 922px, where WordPress keeps them at 60% down to 600px.
- **Hero check:** compared with the demo at 1440, 1024 and 390px. Pause motion, reduced motion and pages without script were all checked.
- **Behaviour:** the phone menu closes on any navigation and on Escape and scrolls when the screen is short; under reduced motion nothing waits to slide in; without the script bundle every heading and photo still shows.
