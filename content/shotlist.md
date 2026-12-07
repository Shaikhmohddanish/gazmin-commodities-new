# Freepik shot list: GazMin Commodities

> **Client site (`client-site/`):** this list was written for the demo site. Slots 1-2 have no place on the client site (its Home page follows the WordPress layout); slots 3-27 and the new products, 28-51 below, all apply.

For whoever downloads from the client's Freepik account (now branded Magnific). Download by hand: Freepik's terms (section 2) forbid scripts and bots, and the account can be cancelled for it.

## Where the files go

- Photos: `assets/freepik/`, named exactly as in the **File** column (`.jpg`).
- Licences: `assets/freepik/licences/`, one PDF per photo, same name (`bv-coffee.pdf`). Freepik offers the licence PDF in the download history.
- Tell the developer when a batch lands. Nothing else is needed: the build converts, crops and grades the photos.

## Every photo

- **Real photography only.** In Freepik's search filters, exclude AI-generated content. Most of the current site's images look AI-made, and that is a large part of why it reads as cheap.
- **Low-key or golden-hour light, warm highlights.** The site is night navy and gold, so dark, rich frames fit; flat midday light and white studio backgrounds do not.
- **No faces looking into the camera, no posed smiles, no visible text, logos or watermarks.**
- **Size:** at least 2400px wide for the page heroes, at least 1600px wide for everything else. Landscape unless the Crop column says otherwise.
- One subject per frame, cropped tight. A close-up of the commodity itself beats a generic farm or office.

## Home (2)

| # | Slot | Subject | Crop | File |
|---|---|---|---|---|
| 1 | "Supply secured at origin" card | A bulk carrier being loaded with grain at a port quay, dusk or night, aerial or quay-side | 16:9 | `home-origin.jpg` |
| 2 | Spare for Home | Grain silos or a storage terminal at golden hour | 4:5 portrait | `home-terminal.jpg` |

## Business Verticals (20): one per commodity, the commodity itself

| # | Commodity | Subject | Crop | File |
|---|---|---|---|---|
| 3 | Coffee | Green coffee beans spilling from a jute sack, or ripe red cherries on the branch | 4:3 | `bv-coffee.jpg` |
| 4 | Sugar | Raw sugar crystals close up, or a sugar cane field at golden hour | 4:3 | `bv-sugar.jpg` |
| 5 | Wheat | Ripe wheat ears at sunset, low angle | 4:3 | `bv-wheat.jpg` |
| 6 | Rice | Paddy rice grains close up, or terraced paddies at dawn | 4:3 | `bv-rice.jpg` |
| 7 | Cotton | Open cotton bolls on the plant, field behind | 4:3 | `bv-cotton.jpg` |
| 8 | Soybeans | Soybeans and pods close up, dark background | 4:3 | `bv-soybeans.jpg` |
| 9 | Cocoa | Cocoa pods on the tree, or split pod with beans | 4:3 | `bv-cocoa.jpg` |
| 10 | Nuts | Raw cashews or almonds in bulk, close up | 4:3 | `bv-nuts.jpg` |
| 11 | Spices | Whole spices (cardamom, black pepper, cinnamon) on a dark surface | 4:3 | `bv-spices.jpg` |
| 12 | Edible & Industrial Oils | Golden oil pouring, or oilseeds (sunflower, palm fruit) close up | 4:3 | `bv-oils.jpg` |
| 13 | Animal Feed | Maize cobs and soybean meal, bulk | 4:3 | `bv-feed.jpg` |
| 14 | Urea | White urea prills (granules) close up | 4:3 | `bv-urea.jpg` |
| 15 | Sulphur | Yellow sulphur granules or a sulphur stockpile at a port | 4:3 | `bv-sulphur.jpg` |
| 16 | Potash | Red or pink potash granules close up | 4:3 | `bv-potash.jpg` |
| 17 | DAP | Dark grey DAP fertiliser granules close up | 4:3 | `bv-dap.jpg` |
| 18 | Rock Phosphate | Phosphate ore pile or an open phosphate mine | 4:3 | `bv-rockphosphate.jpg` |
| 19 | NPK | Mixed NPK fertiliser granules close up | 4:3 | `bv-npk.jpg` |
| 20 | Bitumen | Bitumen being laid on a road at dusk, or bitumen drums at a terminal | 4:3 | `bv-bitumen.jpg` |
| 21 | Diesel (EN590) and Jet Fuel | A refinery lit at night, or an aircraft being refuelled | 4:3 | `bv-diesel.jpg` |
| 22 | Cement, Steel Bars & Copper Cathode | Steel rebar bundles, copper cathode sheets, or cement silos | 4:3 | `bv-metals.jpg` |

## Inner page heroes (5): wide, the place or the trade

| # | Page | Subject | Crop | File |
|---|---|---|---|---|
| 23 | The Group | Business Bay, Dubai skyline at blue hour (the head office's district) | 21:9 | `hero-the-group.jpg` |
| 24 | Corporate Profile | Aerial of a container or bulk port at night | 21:9 | `hero-profile.jpg` |
| 25 | Why GazMin | Aerial of a bulk carrier at sea, deep blue water | 21:9 | `hero-why.jpg` |
| 26 | Careers | Glass office towers in Business Bay from street level, dusk | 21:9 | `hero-careers.jpg` |
| 27 | Contact | Business Bay towers along the Dubai Canal at night | 21:9 | `hero-contact.jpg` |

## New products (24): one per product, the product itself

From the client's "New products to be added" list. Eighteen cards still show a "Photo to follow" tile and six use the client's own photos as stand-ins (`content/new-products.json` records which).

**How to fill a slot:**
1. Open its **search** link, logged in to the client's Freepik account. In the filters choose **Photo** and **Landscape**, and switch off **AI-generated**.
2. Pick a photo that shows the product itself (the **What to look for** column), and use **Download**.
3. Save it in `client-site/media-src/products/` under the name in the **File** column (replace the existing file for the six stand-ins). Any size; large originals are fine.
4. Note its Freepik page address (or ID); the photo's source and licence are recorded with each product.

Then everything else (resizing, WebP, the cards, alt text, the client review sheet, the checks) is a scripted step: `node scripts/media.mjs` and the product's `img` set to `prod-<file name without .jpg>`.

### Required: the 18 products with no photo yet

| # | Product | What to look for | File | Freepik |
|---|---|---|---|---|
| 32 | Liquefied Natural Gas (LNG) | An LNG carrier (round or membrane tanks) at sea or at a terminal | `liquefied-natural-gas-lng.jpg` | [search](https://www.freepik.com/search?format=search&query=lng%20tanker%20ship&type=photo) |
| 33 | Liquefied Petroleum Gas (LPG) | LPG storage spheres at a terminal, or an LPG carrier | `liquefied-petroleum-gas-lpg-propane-butane.jpg` | [search](https://www.freepik.com/search?format=search&query=lpg%20storage%20tanks&type=photo) |
| 34 | Light & Heavy Crude Oil | A crude tanker at sea, or a pumpjack at dusk | `light-heavy-crude-oil.jpg` | [search](https://www.freepik.com/search?format=search&query=crude%20oil%20tanker%20ship&type=photo) |
| 35 | Gasoline (RON 91, 95, 98) | A refinery lit at night, or a fuel tank farm; no brand logos | `gasoline-ron-91-95-98.jpg` | [search](https://www.freepik.com/search?format=search&query=oil%20refinery%20night&type=photo) |
| 36 | Petroleum Coke (Petcoke) | Black, porous petroleum coke granules or a petcoke stockpile; **not coal** (coal is shinier and smoother) | `petroleum-coke-petcoke.jpg` | [search](https://www.freepik.com/search?format=search&query=petroleum%20coke&type=photo) |
| 37 | Naphtha | Refinery distillation columns or a cracker at dusk | `naphtha.jpg` | [search](https://www.freepik.com/search?format=search&query=refinery%20distillation%20column&type=photo) |
| 38 | Paraffin Wax | White paraffin wax slabs or pastilles, close up | `paraffin-wax.jpg` | [search](https://www.freepik.com/search?format=search&query=paraffin%20wax%20pellets&type=photo) |
| 40 | Aluminium Ingots | Stacks of bright aluminium ingots | `aluminium-ingots.jpg` | [search](https://www.freepik.com/search?format=search&query=aluminum%20ingots&type=photo) |
| 41 | Zinc Ingots | Stacks of grey zinc ingots | `zinc-ingots.jpg` | [search](https://www.freepik.com/search?format=search&query=zinc%20ingots&type=photo) |
| 42 | Lead Ingots | Stacks of dull grey lead ingots | `lead-ingots.jpg` | [search](https://www.freepik.com/search?format=search&query=lead%20ingots&type=photo) |
| 43 | High Carbon Ferrochrome | **Silvery-grey metallic lumps** of ferrochrome alloy, close up; not dark ore | `high-carbon-ferrochrome.jpg` | [search](https://www.freepik.com/search?format=search&query=ferrochrome&type=photo) |
| 45 | Bauxite | Red-brown bauxite ore close up, or a bauxite mine | `bauxite.jpg` | [search](https://www.freepik.com/search?format=search&query=bauxite%20ore&type=photo) |
| 46 | Manganese Ore | Dark, metallic-black manganese ore lumps, close up | `manganese-ore.jpg` | [search](https://www.freepik.com/search?format=search&query=manganese%20ore&type=photo) |
| 47 | Metal Scrap | Sorted ferrous scrap at a scrap yard | `metal-scrap.jpg` | [search](https://www.freepik.com/search?format=search&query=scrap%20metal%20yard&type=photo) |
| 48 | Copper Millberry Scrap | **Bright, bare copper wire** (no insulation, no tarnish), close up | `copper-millberry-scrap.jpg` | [search](https://www.freepik.com/search?format=search&query=copper%20wire%20scrap&type=photo) |
| 49 | Aluminium Scrap | Baled aluminium scrap or extrusion offcuts | `aluminium-scrap.jpg` | [search](https://www.freepik.com/search?format=search&query=aluminum%20scrap&type=photo) |
| 50 | Brass Scrap | Yellow brass fittings and turnings | `brass-scrap.jpg` | [search](https://www.freepik.com/search?format=search&query=brass%20scrap&type=photo) |
| 51 | Lead-Acid Battery Scrap | **Whole spent car batteries** stacked at a recycling yard; not new batteries on a shelf | `lead-acid-battery-scrap.jpg` | [search](https://www.freepik.com/search?format=search&query=used%20car%20batteries%20recycling&type=photo) |

### Recommended: replace the 6 stand-ins

| # | Product | What to look for | File | Freepik | The stand-in now shows |
|---|---|---|---|---|---|
| 28 | Ammonium Nitrate | White ammonium nitrate prills, close up | `ammonium-nitrate.jpg` | [search](https://www.freepik.com/search?format=search&query=ammonium%20nitrate%20fertilizer&type=photo) | a urea warehouse, announced to screen readers as Ammonium Nitrate |
| 29 | Ammonium Sulphate | White ammonium sulphate crystals, close up | `ammonium-sulphate.jpg` | [search](https://www.freepik.com/search?format=search&query=ammonium%20sulfate%20fertilizer&type=photo) | a urea photo |
| 30 | Calcium Ammonium Nitrate (CAN) | Grey-white CAN granules, close up | `calcium-ammonium-nitrate-can.jpg` | [search](https://www.freepik.com/search?format=search&query=granular%20fertilizer%20close%20up&type=photo) | nearly the same photo as MAP |
| 31 | Monoammonium Phosphate (MAP) | Grey MAP granules, close up | `monoammonium-phosphate-map.jpg` | [search](https://www.freepik.com/search?format=search&query=phosphate%20fertilizer%20granules&type=photo) | nearly the same photo as CAN |
| 39 | Kerosene | Fuel storage tanks at a depot; no brand logos | `kerosene.jpg` | [search](https://www.freepik.com/search?format=search&query=fuel%20storage%20tanks&type=photo) | fuel drums like the Bitumen row's |
| 44 | Iron Ore | Iron ore fines, lump or pellets close up | `iron-ore.jpg` | [search](https://www.freepik.com/search?format=search&query=iron%20ore%20pellets&type=photo) | the open-pit mine photo already used on Home |

Check every pick before it goes in: petcoke, ferrochrome, millberry copper and battery scrap are often mislabelled on stock sites.

## Not from Freepik

- **Leadership portraits** (Ashok Sagar, Mohit Sagar): professional photos from the client. The current files are a casual sofa photo and a soft crop; a matching pair shot against a plain dark background would lift the Home page more than any stock photo.
- **Hero video:** the current harvest clip stays unless the client prefers the seedling-on-black clip from their own samples.
