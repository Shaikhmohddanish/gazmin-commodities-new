// npm test
// The client review sheet must carry every new product with its exact draft wording and photo status,
// and every question the client has to answer before the drafts go live.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const sheet = join(site, "docs", "new-products-review.docx");
const { products } = JSON.parse(readFileSync(join(site, "content", "new-products.json"), "utf8"));

const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function sheetText() {
  assert.ok(existsSync(sheet), `review sheet missing: ${sheet}`);
  const xml = execFileSync("unzip", ["-p", sheet, "word/document.xml"], { encoding: "utf8", maxBuffer: 1 << 26 });
  // One paragraph per line, runs joined, so a phrase split over runs still reads whole.
  return decode(xml.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, ""));
}

test("lists all 24 new products by name", () => {
  const text = sheetText();
  assert.equal(products.length, 24);
  for (const p of products) assert.ok(text.includes(p.name), `missing product name: ${p.name}`);
});

test("carries every draft description word for word", () => {
  const text = sheetText();
  for (const p of products) assert.ok(text.includes(p.blurb), `draft differs or is missing for ${p.name}`);
});

test("states each product's photo status", () => {
  const text = sheetText();
  const standIns = products.filter((p) => p.photo.kind === "stand-in").length;
  const toFollow = products.filter((p) => p.photo.kind === "placeholder").length;
  assert.equal((text.match(/Your photo, for now/g) ?? []).length, standIns, "stand-in label count");
  assert.equal((text.match(/Photo to follow/g) ?? []).length, toFollow, "placeholder label count");
});

test("asks every open question", () => {
  const text = sheetText();
  for (const needle of [
    "Material Construction",
    "Cement, Steel Bars & Copper Cathode",
    "Fertilisers",
    "18–21",
    "Kerosene",
    "GazMin Oils & Minerals",
    "Founder & Executive Chairman",
    "We deliver with precision, control and consistency",
  ]) assert.ok(text.includes(needle), `question missing: ${needle}`);
});

test("embeds the six stand-in photos", () => {
  const files = execFileSync("unzip", ["-Z1", sheet], { encoding: "utf8" }).split("\n").filter((f) => f.startsWith("word/media/"));
  assert.equal(files.length, products.filter((p) => p.photo.kind === "stand-in").length);
});

test("gets the existing numbering right in the numbering question", () => {
  const text = sheetText();
  assert.doesNotMatch(text, /fertilisers are numbered 1 to 17/);
  assert.match(text, /12 to 17/);
});
