/**
 * Builds the brand assets used by the design concepts from the client's own source files in /docs:
 *   - public/brand/logo.svg, public/brand/mark.svg and src/app/icon.svg  (from the vector logo PDF, colours unchanged)
 *   - public/images/*.webp                                               (clean crops of the deck / rate-card artwork)
 *   - src/content/images.gen.ts                                          (intrinsic sizes, so images never shift layout)
 *
 * Run:  npm run assets
 *
 * NOTE: every image here is a "representative visual" taken from the client's presentation material.
 * Swap them for real campaign photography before launch (same file names = no code changes).
 * No pricing artwork is ever cropped from the rate card.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = path.join(ROOT, "docs");
const OUT_IMG = path.join(ROOT, "public", "images");
const OUT_BRAND = path.join(ROOT, "public", "brand");

/* ---------------------------------------------------------------- PDF helpers */

/** Returns every stream object in a PDF as { dict, data } (data still encoded). */
function pdfStreams(file) {
  const buf = fs.readFileSync(file);
  const s = buf.toString("latin1");
  const re = /(?<!end)stream\r?\n/g;
  const out = [];
  let m;
  while ((m = re.exec(s))) {
    const start = m.index + m[0].length;
    const end = s.indexOf("endstream", start);
    if (end < 0) break;
    const objStart = s.lastIndexOf(" obj", m.index);
    out.push({ dict: s.slice(objStart, m.index), data: buf.subarray(start, end) });
    re.lastIndex = end + 9;
  }
  return out;
}

/** Full-page JPEGs embedded in a PDF, in page order. */
function pageImages(file, minWidth = 1000) {
  return pdfStreams(file)
    .filter(({ dict }) => dict.length < 2000 && /\/Subtype\s*\/Image/.test(dict) && /DCTDecode/.test(dict))
    .filter(({ dict }) => +(/\/Width\s+(\d+)/.exec(dict)?.[1] ?? 0) >= minWidth)
    .map(({ dict, data }) => (/FlateDecode/.test(dict) ? zlib.inflateSync(data) : data));
}

/* ---------------------------------------------------------------- 1. Logo */

function buildLogo() {
  const stream = pdfStreams(path.join(DOCS, "KRISH INTRATRADE LOGO.pdf"))[0];
  const src = zlib.inflateSync(stream.data).toString("latin1");
  const BOX = { x0: -1, y1: 203.9371, w: 558.5, h: 204.94 };
  // Screen colours matched to the client's own RGB artwork, keyed by the logo's CMYK values.
  const COLORS = {
    "0.7333 0.9608 0.0000 0.0000": "#693391", // brand purple
    "0.0000 0.2000 1.0000 0.0000": "#FFC905", // brand gold
    "0.0000 0.0000 0.0000 0.7020": "#6D6E71", // wordmark grey
    "0.0000 0.0000 0.0000 0.6000": "#808285", // rule grey
  };
  const f = (n) => (+n).toFixed(2).replace(/\.?0+$/, "");
  const X = (x) => f(+x - BOX.x0);
  const Y = (y) => f(BOX.y1 - +y);
  let stack = [];
  let d = "";
  let fill = "#000";
  const shapes = [];
  for (const t of src.split(/\s+/).filter(Boolean)) {
    if (/^-?\d*\.?\d+$/.test(t)) {
      stack.push(t);
      continue;
    }
    if (t === "m") d += `M${X(stack[0])} ${Y(stack[1])}`;
    else if (t === "l") d += `L${X(stack[0])} ${Y(stack[1])}`;
    else if (t === "c") d += `C${X(stack[0])} ${Y(stack[1])} ${X(stack[2])} ${Y(stack[3])} ${X(stack[4])} ${Y(stack[5])}`;
    else if (t === "h") d += d.endsWith("Z") ? "" : "Z";
    else if (t === "k") fill = COLORS[stack.map((v) => (+v).toFixed(4)).join(" ")];
    else if (t === "f") {
      shapes.push({ fill, d });
      d = "";
    }
    stack = [];
  }
  const svg = (list, viewBox, label) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${label}">\n${list
      .map((s) => `  <path fill="${s.fill}" d="${s.d}"/>`)
      .join("\n")}\n</svg>\n`;
  // shapes: 0 KRISH · 1 INTRATRADE PVT. LTD. · 2-5 K mark · 6 OUTDOOR MEDIA · 7 rule
  const mark = [shapes[2], shapes[3], shapes[4], shapes[5]];
  fs.mkdirSync(OUT_BRAND, { recursive: true });
  fs.writeFileSync(path.join(OUT_BRAND, "logo.svg"), svg(shapes, `0 0 ${BOX.w} ${BOX.h}`, "Krish Intratrade Pvt. Ltd. — Outdoor Media"));
  fs.writeFileSync(path.join(OUT_BRAND, "mark.svg"), svg(mark, "0 0 140.2 152", "Krish"));
  // favicon: the K mark, centred on a white rounded tile
  fs.writeFileSync(
    path.join(ROOT, "src", "app", "icon.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="36" fill="#fff"/><g transform="translate(26 20)">${mark
      .map((s) => `<path fill="${s.fill}" d="${s.d}"/>`)
      .join("")}</g></svg>\n`,
  );
  console.log("logo  →", shapes.length, "paths");
}

/* ---------------------------------------------------------------- 2. Images */

// [name, source, pageIndex (0-based), x, y, w, h]  — clean, text-free regions only.
const D = "deck";
const R = "rate";
const CROPS = [
  // deck — slide base images (index = order of full-page images inside the PDF)
  ["msrtc-station-totem", D, 0, 640, 480, 860, 360],
  ["local-train-platform", D, 0, 150, 520, 370, 330],
  ["msrtc-bus-stand", D, 3, 0, 475, 540, 305],
  ["cr-local-train", D, 3, 650, 455, 390, 325],
  ["wr-ac-local", D, 3, 1130, 455, 489, 325],
  ["panorama-strip", D, 6, 230, 690, 1170, 175],
  ["tile-signboards", D, 6, 38, 346, 247, 284],
  ["tile-digital-hoarding", D, 6, 294, 332, 247, 298],
  ["tile-grab-handles", D, 6, 551, 332, 234, 298],
  ["tile-train-wrap", D, 6, 832, 332, 243, 298],
  ["tile-in-train-screen", D, 6, 1085, 332, 245, 298],
  ["tile-station-screens", D, 6, 1340, 332, 240, 298],
  ["in-train-screen", D, 8, 800, 60, 620, 700],
  ["ddis-ticket-counters", D, 9, 740, 130, 879, 620],
  ["bus-stand-branding", D, 10, 38, 240, 480, 238],
  ["grab-handles-msrtc", D, 10, 38, 602, 520, 203],
  ["msrtc-highway", D, 10, 1100, 580, 519, 260],
  ["hoarding", D, 11, 45, 290, 495, 200],
  ["glow-sign", D, 11, 572, 290, 478, 205],
  ["bus-full-wrap", D, 11, 1082, 290, 493, 205],
  ["electronic-media", D, 11, 45, 588, 495, 206],
  ["av-announcement", D, 11, 572, 583, 478, 237],
  ["in-bus-led", D, 11, 1082, 588, 493, 210],
  ["nmmt-bus-exterior", D, 12, 612, 130, 1007, 425],
  ["nmmt-grab-handles", D, 12, 562, 565, 296, 195],
  ["nmmt-seat-back", D, 12, 884, 565, 320, 195],
  ["nmmt-window-top", D, 12, 1232, 565, 350, 195],
  ["nagpur-metro-platform", D, 13, 640, 130, 979, 400],
  ["nagpur-staircase", D, 13, 548, 548, 337, 228],
  ["nagpur-entry", D, 13, 900, 548, 330, 228],
  ["nagpur-platform-boards", D, 13, 1243, 548, 345, 228],
  ["csmt-train", D, 15, 0, 150, 520, 350],
  ["csmt-building", D, 15, 540, 240, 360, 320],
  ["msrtc-ghat-road", D, 15, 1090, 260, 510, 255],
  // rate card — photographs and key visual only (never the pricing panels)
  ["real-bus-stand", R, 2, 50, 412, 410, 190],
  ["real-pillar-branding", R, 2, 50, 629, 410, 190],
  ["real-led-hoarding", R, 2, 50, 930, 410, 300],
  ["real-grab-handles", R, 2, 50, 1343, 410, 310],
  ["cr-below-window-wrap", R, 3, 50, 410, 410, 153],
  ["cr-ac-exterior-wrap", R, 3, 50, 828, 410, 138],
  ["cr-ac-interior", R, 3, 50, 1012, 410, 136],
  ["real-ddis-counters", R, 4, 130, 1340, 330, 290],
  ["real-in-train-lcd", R, 4, 50, 836, 298, 180],
  ["real-nmmt-wrap", R, 5, 50, 412, 410, 188],
  ["real-nmmt-seat-back", R, 5, 424, 810, 344, 174],
  ["real-nmmt-window-top", R, 5, 798, 810, 343, 174],
  ["real-nagpur-platform", R, 6, 50, 412, 264, 242],
  ["real-nagpur-concourse", R, 6, 618, 412, 262, 242],
  ["key-visual", R, 7, 0, 385, 1191, 680],
  ["vehicles-strip", R, 7, 0, 770, 1191, 295],
];

async function buildImages() {
  const pages = {
    [D]: pageImages(path.join(DOCS, "Krish Outdoor Total Media_PPT.pdf")),
    [R]: pageImages(path.join(DOCS, "Krish_IPL_Commerical-Rate-Card.pdf")),
  };
  fs.mkdirSync(OUT_IMG, { recursive: true });
  const manifest = {};
  for (const [name, src, page, left, top, width, height] of CROPS) {
    let img = sharp(pages[src][page]).extract({ left, top, width, height });
    // Small crops are enlarged with a high-quality kernel so they stay smooth on retina screens.
    const scale = width < 700 ? 2 : width < 1000 ? 1.5 : 1;
    const outW = Math.round(width * scale);
    const outH = Math.round(height * scale);
    if (scale > 1) img = img.resize(outW, outH, { kernel: "lanczos3" }).sharpen({ sigma: 0.5 });
    await img.webp({ quality: 82, effort: 5 }).toFile(path.join(OUT_IMG, `${name}.webp`));
    manifest[name] = { w: outW, h: outH };
  }
  const lines = Object.entries(manifest).map(([k, v]) => `  '${k}': { w: ${v.w}, h: ${v.h} },`);
  fs.writeFileSync(
    path.join(ROOT, "src", "content", "images.gen.ts"),
    `// Generated by scripts/build-assets.mjs — do not edit.\nexport const IMAGES = {\n${lines.join("\n")}\n} as const;\nexport type ImageName = keyof typeof IMAGES;\n`,
  );
  const total = fs.readdirSync(OUT_IMG).reduce((n, f) => n + fs.statSync(path.join(OUT_IMG, f)).size, 0);
  console.log("images →", CROPS.length, "files,", (total / 1024).toFixed(0), "KB total");
}

fs.mkdirSync(path.join(ROOT, "src", "components", "shared"), { recursive: true });
fs.mkdirSync(path.join(ROOT, "src", "content"), { recursive: true });
buildLogo();
await buildImages();
