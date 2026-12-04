// The client's review sheet for the new products: each draft, its photo, a column for their decision,
// and the questions that must be answered before the drafts go live. Built from content/new-products.json.
//   npm run review-sheet   -> docs/new-products-review.docx      (npm test checks it)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, ImageRun, LevelFormat, Packer, PageNumber,
  Paragraph, ShadingType, Table, TableCell, TableRow, TextRun, VerticalAlign, WidthType,
} from "docx";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");

const NAVY = "1E3264";
const GOLD = "DCB41E";
const GREY = "555555";
const FONT = "Arial";
const { products } = JSON.parse(readFileSync(join(site, "content", "new-products.json"), "utf8"));
const CATEGORIES = [
  ["fertilizers", "Fertilizers"],
  ["oil-gas", "Oil & Gas"],
  ["metals", "Metals & Construction Materials"],
];

// A4 with 2 cm margins: 11906 - 2 x 1134 = 9638 DXA of text width.
const COLS = [1900, 4138, 1900, 1700];
const TABLE_WIDTH = COLS.reduce((a, b) => a + b, 0);
const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
const margins = { top: 100, bottom: 100, left: 120, right: 120 };

const text = (t, opts = {}) => new TextRun({ text: t, font: FONT, ...opts });
const para = (children, opts = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], spacing: { after: 120 }, ...opts });

function cell(children, width, opts = {}) {
  return new TableCell({ children, width: { size: width, type: WidthType.DXA }, borders, margins, verticalAlign: VerticalAlign.TOP, ...opts });
}

const header = new TableRow({
  tableHeader: true,
  children: ["Product", "Draft description", "Photo", "Approved, or your changes"].map((h, i) =>
    cell([para(text(h, { bold: true, color: "FFFFFF", size: 20 }), { spacing: { after: 0 } })], COLS[i], {
      shading: { type: ShadingType.CLEAR, color: "auto", fill: NAVY },
    }),
  ),
});

async function thumbnail(slug) {
  // The stand-in photos are on the site as WebP; Word takes JPEG. 480x360 keeps them sharp at 1.1 inches wide.
  return sharp(join(site, "public", "media", `prod-${slug}-800.webp`)).resize(480, 360, { fit: "cover" }).jpeg({ quality: 80 }).toBuffer();
}

async function row(p) {
  const photo =
    p.photo.kind === "stand-in"
      ? [
          new Paragraph({ children: [new ImageRun({ type: "jpg", data: await thumbnail(p.slug), transformation: { width: 104, height: 78 } })], spacing: { after: 60 } }),
          para(text("Your photo, for now", { size: 18, color: GREY }), { spacing: { after: 0 } }),
        ]
      : [para(text("Photo to follow", { size: 18, color: GREY, italics: true }), { spacing: { after: 0 } })];
  return new TableRow({
    cantSplit: true,
    children: [
      cell([para(text(p.name, { bold: true, size: 20, color: NAVY }), { spacing: { after: 40 } }), ...(p.sub ? [para(text(p.sub, { size: 18, color: GREY }), { spacing: { after: 0 } })] : [])], COLS[0]),
      cell([para(text(p.blurb, { size: 20 }), { spacing: { after: 0 } })], COLS[1]),
      cell(photo, COLS[2]),
      cell([para(text(""), { spacing: { after: 0 } })], COLS[3]),
    ],
  });
}

const bullet = (t) => new Paragraph({ children: [text(t, { size: 22 })], numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 } });
const answerLine = () =>
  new Paragraph({ children: [text("Answer:", { size: 20, color: GREY })], border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF", space: 6 } }, spacing: { before: 60, after: 240 }, indent: { left: 360 } });
const question = (t) => [new Paragraph({ children: [text(t, { size: 22 })], numbering: { reference: "questions", level: 0 }, spacing: { after: 60 } }), answerLine()];

const counts = Object.fromEntries(CATEGORIES.map(([id]) => [id, products.filter((p) => p.category === id).length]));
const standIns = products.filter((p) => p.photo.kind === "stand-in").length;

const body = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [text("New products: draft copy for your approval")] }),
  new Paragraph({
    children: [text("GazMin Commodities website, Business Verticals page. Prepared 5 December 2026.", { size: 22, color: GREY })],
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 8 } },
    spacing: { after: 240 },
  }),
  para(
    text(
      `You sent us ${products.length} new products by name. For each one we have written a short description and placed a photo. Nothing below goes live until you approve it.`,
      { size: 22 },
    ),
  ),
  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text("How to reply")] }),
  bullet("In the last column, write “Approved”, or the wording you would like instead."),
  bullet("Answer the questions at the end of this document."),
  bullet("Send the file back to us; we update the website from it."),
  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text("How the descriptions are written")] }),
  bullet("Each describes the product only: what it is, its common grades and its typical uses."),
  bullet("None makes a claim about GazMin: no volumes, origins, certifications or partners. Add any of these you would like to state about your own supply."),
  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text("Photos")] }),
  para(
    text(
      `${standIns} products show one of your own photos for now. The other ${products.length - standIns} show a placeholder tile on the website until a photo is chosen. You are welcome to send photos you hold the rights to; we can also send a shot list with a suggested subject for each product, for choosing from your stock-photo account.`,
      { size: 22 },
    ),
  ),
];

for (const [id, title] of CATEGORIES) {
  const rows = await Promise.all(products.filter((p) => p.category === id).map(row));
  body.push(
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text(`${title} (${counts[id]} new)`)], pageBreakBefore: true }),
    new Table({ width: { size: TABLE_WIDTH, type: WidthType.DXA }, columnWidths: COLS, rows: [header, ...rows] }),
  );
}

body.push(
  new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text("Questions for you")], pageBreakBefore: true }),
  ...question("Category name. Your list calls the third group “Material Construction”; the website calls it “Metals & Construction Materials”. All twelve products are metals, ores or scrap. Which name should the page use?"),
  ...question("The existing entry “Cement, Steel Bars & Copper Cathode” is not on your new list. Should it stay, or come off the page?"),
  ...question("Spelling. Your new list says “Fertilisers”; the website says “Fertilizers”. Which should we use?"),
  ...question("Numbering. The existing products are numbered 1 to 17 (Agri Commodities 1 to 11, Fertilizers 12 to 17), and your Activities document skips straight from 17 to 22. Should the four new fertilisers be numbered 18–21?"),
  ...question("Kerosene. The page already lists “Diesel (EN590) and Jet Fuel”, and jet fuel is a kerosene-type fuel. Should Kerosene stay as a product of its own?"),
  ...question("Your sister company GazMin Oils & Minerals is described on the Home page as handling crude oil, natural gas, iron ore, copper, manganese and bauxite. Is it right for GazMin Commodities to list these products as well?"),
  ...question("Leadership title. The Home page says “Ashok Sagar, Founder & Chairman”; the Corporate Profile page says “Ashok K Sagar, Founder & Executive Chairman”. Which is correct?"),
  new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text("For your information")] }),
  para(
    text(
      "The new first screen of the Home page replaces the old picture slider, so its four lines, such as “We deliver with precision, control and consistency”, no longer appear. Tell us if you would like any of them back elsewhere on the site.",
      { size: 22 },
    ),
  ),
);

const doc = new Document({
  creator: "GazMin Commodities website team",
  title: "New products: draft copy for your approval",
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", run: { font: FONT, size: 40, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 120 }, keepNext: true } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 24, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
      { reference: "questions", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 360 } } } }] },
    ],
  },
  sections: [
    {
      properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      footers: {
        default: new Footer({
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [text("Page ", { size: 18, color: GREY }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: GREY }), text(" of ", { size: 18, color: GREY }), new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 18, color: GREY })] })],
        }),
      },
      children: body,
    },
  ],
});

mkdirSync(join(site, "docs"), { recursive: true });
const out = join(site, "docs", "new-products-review.docx");
writeFileSync(out, await Packer.toBuffer(doc));
console.log("wrote", out);
