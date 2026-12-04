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

From the client's "New products to be added" list. Until these arrive, six cards use the client's own photos as stand-ins and eighteen show a "Photo to follow" tile (`content/new-products.json` records which).
On the client site the files go in `client-site/media-src/products/`, named exactly as in the **File** column; then run `node scripts/media.mjs` and set the product's `img` to `prod-<file name without .jpg>`.

| # | Product | Subject | Crop | File |
|---|---|---|---|---|
| 28 | Ammonium Nitrate | White ammonium nitrate prills, close up | 4:3 | `ammonium-nitrate.jpg` |
| 29 | Ammonium Sulphate | White ammonium sulphate crystals, close up | 4:3 | `ammonium-sulphate.jpg` |
| 30 | Calcium Ammonium Nitrate (CAN) | Grey-white CAN granules, close up | 4:3 | `calcium-ammonium-nitrate-can.jpg` |
| 31 | Monoammonium Phosphate (MAP) | Grey MAP granules, close up | 4:3 | `monoammonium-phosphate-map.jpg` |
| 32 | Liquefied Natural Gas (LNG) | An LNG carrier at sea or at a terminal | 4:3 | `liquefied-natural-gas-lng.jpg` |
| 33 | Liquefied Petroleum Gas (LPG) | LPG storage spheres at a terminal, or a gas carrier | 4:3 | `liquefied-petroleum-gas-lpg-propane-butane.jpg` |
| 34 | Light & Heavy Crude Oil | A crude tanker at sea, or a pumpjack at dusk | 4:3 | `light-heavy-crude-oil.jpg` |
| 35 | Gasoline (RON 91, 95, 98) | A refinery lit at night, or a fuel tank farm (no brand logos) | 4:3 | `gasoline-ron-91-95-98.jpg` |
| 36 | Petroleum Coke (Petcoke) | A stockpile of black petroleum coke at a terminal | 4:3 | `petroleum-coke-petcoke.jpg` |
| 37 | Naphtha | Refinery distillation columns or a cracker at dusk | 4:3 | `naphtha.jpg` |
| 38 | Paraffin Wax | White paraffin wax slabs or pastilles, close up | 4:3 | `paraffin-wax.jpg` |
| 39 | Kerosene | Fuel storage tanks or drums at a depot (no brand logos) | 4:3 | `kerosene.jpg` |
| 40 | Aluminium Ingots | Stacks of aluminium ingots | 4:3 | `aluminium-ingots.jpg` |
| 41 | Zinc Ingots | Stacks of zinc ingots | 4:3 | `zinc-ingots.jpg` |
| 42 | Lead Ingots | Stacks of lead ingots | 4:3 | `lead-ingots.jpg` |
| 43 | High Carbon Ferrochrome | Lumps of ferrochrome alloy, close up | 4:3 | `high-carbon-ferrochrome.jpg` |
| 44 | Iron Ore | Iron ore fines, lump or pellets close up, or an iron ore mine | 4:3 | `iron-ore.jpg` |
| 45 | Bauxite | Red bauxite ore close up, or a bauxite mine | 4:3 | `bauxite.jpg` |
| 46 | Manganese Ore | Dark manganese ore lumps, close up | 4:3 | `manganese-ore.jpg` |
| 47 | Metal Scrap | Sorted ferrous scrap at a scrap yard | 4:3 | `metal-scrap.jpg` |
| 48 | Copper Millberry Scrap | Bright, bare copper wire scrap, close up | 4:3 | `copper-millberry-scrap.jpg` |
| 49 | Aluminium Scrap | Baled aluminium scrap or extrusion offcuts | 4:3 | `aluminium-scrap.jpg` |
| 50 | Brass Scrap | Yellow brass fittings and turnings | 4:3 | `brass-scrap.jpg` |
| 51 | Lead-Acid Battery Scrap | Spent car batteries stacked at a recycling yard | 4:3 | `lead-acid-battery-scrap.jpg` |

Check every pick before it goes in: petcoke, ferrochrome, millberry copper and battery scrap are often mislabelled on stock sites.

## Not from Freepik

- **Leadership portraits** (Ashok Sagar, Mohit Sagar): professional photos from the client. The current files are a casual sofa photo and a soft crop; a matching pair shot against a plain dark background would lift the Home page more than any stock photo.
- **Hero video:** the current harvest clip stays unless the client prefers the seedling-on-black clip from their own samples.
