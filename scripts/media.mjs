// Publishes the new products' photos and the team's portraits.
//   node scripts/media.mjs
// Each media-src/products/<slug>.(jpg|jpeg|png|webp) becomes public/media/prod-<slug>-800.webp and
// -1600.webp; each media-src/team/<slug>.* (copied from gazminintl.com/who-we-are/) becomes
// public/media/team-<slug>-800.webp and -1600.webp. Every source is converted on every run: there are at most 24, and a replacement photo
// whose file is older than the last output (unzipped downloads often are) must still be published.
// (The client's other photos and the hero video were converted for the demo site by
// ../site/scripts/media.mjs and copied here as they are.)
import { readdirSync, mkdirSync } from "node:fs";
import { join, dirname, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "media");
mkdirSync(out, { recursive: true });

for (const [folder, prefix] of [["products", "prod"], ["team", "team"]]) {
  const src = join(root, "media-src", folder);
  let made = 0;
  for (const file of readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
    const from = join(src, file);
    for (const width of [800, 1600]) {
      const to = join(out, `${prefix}-${parse(file).name}-${width}.webp`);
      await sharp(from).resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to);
      made++;
    }
  }
  console.log(`${made} ${folder} images written to public/media`);
}
