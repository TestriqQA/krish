/**
 * Copies everything that is published in the CMS (Sanity) into src/content/cms.json.
 * Runs by itself before `npm run dev` and `npm run build`; the website is then built from that file.
 *
 * On a build server (GitHub Actions) a failure stops the build, so the website that is already online stays as it is.
 * On a developer's computer the file from the last run is used instead.
 *
 * To see unpublished drafts on your own computer: `npm run preview:drafts` inside studio/ (after `npx sanity login`).
 * Never commit cms.json from such a run.
 */
import { readFile, writeFile } from "node:fs/promises";

const PROJECT = "j55ydkls";
const DATASET = "production";
const API = `https://${PROJECT}.api.sanity.io/v2025-02-19/data/query/${DATASET}`;
const CDN = `https://cdn.sanity.io/images/${PROJECT}/${DATASET}`;
const FILES = `https://cdn.sanity.io/files/${PROJECT}/${DATASET}`;
const FILE = new URL("../src/content/cms.json", import.meta.url);

const page = (type) => `*[_id == "${type}"][0]`;
const list = (type, extra = "", order = "orderRank asc") => `*[_type == "${type}"] | order(${order}) { ...${extra} }`;
const network = `, "network": network->slug.current`;

const QUERY = `{
  "companyDetails": ${page("companyDetails")},
  "homePage": ${page("homePage")},
  "aboutPage": ${page("aboutPage")},
  "teamPage": ${page("teamPage")},
  "careersPage": ${page("careersPage")},
  "contactPage": ${page("contactPage")},
  "websiteDesign": ${page("websiteDesign")},
  "heroSlide": ${list("heroSlide")},
  "testimonial": ${list("testimonial")},
  "network": ${list("network")},
  "mediaFormat": ${list("mediaFormat", network)},
  "groundPhoto": ${list("groundPhoto", network)},
  "town": ${list("town", `, "networks": networks[]->slug.current`, "name asc")},
  "caseStudy": ${list("caseStudy", `${network}, "draftNote": null`)},
  "person": ${list("person")},
  "lifeCategory": ${list("lifeCategory")},
  "lifeEvent": ${list("lifeEvent", `, "category": category->slug.current`, "date desc, _createdAt desc")},
  "jobOpening": ${list("jobOpening")},
  "employeeStory": ${list("employeeStory")},
  "question": ${list("question")}
}`;

const images = {};
const WIDTHS = [480, 800, 1200, 1600, 2000, 2560];
/** Icons are small drawings; the Studio refuses larger ones as well (studio/components/OwnIcon.tsx). */
const MOST_DRAWING = 12_000;
const percent = (n) => `${Math.round(Math.min(1, Math.max(0, n)) * 1000) / 10}%`;

/** Turns a picture from the CMS into a name that <Img> understands, and keeps its address and size in `images`. */
function picture({ asset, alt, crop, hotspot }) {
  const [, hash, w, h, ext] = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(asset._ref) ?? [];
  if (!hash) throw new Error(`Unknown picture reference: ${asset._ref}`);
  if (ext === "svg") {
    // drawings are sharp at any size, and the image server leaves them as they are
    const drawing = `cms-${hash.slice(0, 16)}`;
    const src = `${CDN}/${hash}-${w}x${h}.svg`;
    images[drawing] = { w: Number(w), h: Number(h), src, srcSet: `${src} ${w}w` };
    return { image: drawing, alt: alt ?? "" };
  }
  const c = { left: 0, top: 0, right: 0, bottom: 0, ...crop };
  const x = Math.round(c.left * w);
  const y = Math.round(c.top * h);
  const width = Math.round(w * (1 - c.left - c.right));
  const height = Math.round(h * (1 - c.top - c.bottom));
  const cropped = width < w || height < h;
  // the point that must stay visible, measured inside the cropped picture
  const focus = hotspot && `${percent((hotspot.x * w - x) / width)} ${percent((hotspot.y * h - y) / height)}`;
  // the same file can be used twice with another crop or focus, so these are part of the name
  const name = [
    "cms",
    hash.slice(0, 16),
    ...(cropped ? [x, y, width, height] : []),
    ...(focus ? [`at-${focus.replace(/[^\d ]/g, "").replace(" ", "-")}`] : []),
  ].join("-");
  const base = `${CDN}/${hash}-${w}x${h}.${ext}?${cropped ? `rect=${x},${y},${width},${height}&` : ""}auto=format&q=80`;
  images[name] = {
    w: width,
    h: height,
    ...(focus ? { focus } : {}),
    src: `${base}&w=${Math.min(width, 1600)}`,
    srcSet: [...WIDTHS.filter((s) => s < width), Math.min(width, 2560)].map((s) => `${base}&w=${s} ${s}w`).join(", "),
  };
  return { image: name, alt: alt ?? "", ...(focus ? { focus } : {}) };
}

/** Uploaded icons: the fields that wait for the drawing, by its address. */
const drawings = new Map();
function drawing(ref) {
  const [, hash, size, ext] = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref) ?? [];
  if (ext === "svg") return `${CDN}/${hash}-${size}.svg`;
  console.warn(`CMS: an icon is not an SVG file (${ref}); the website shows its usual icon there.`);
}

/** Reads the uploaded icons. They become part of the pages, so the text of the file is kept without what nobody sees. */
async function readDrawings() {
  await Promise.all(
    [...drawings].map(async ([address, places]) => {
      const file = await fetch(address, { signal: AbortSignal.timeout(30_000) });
      if (!file.ok) throw new Error(`The icon ${address} answered ${file.status}`);
      const text = (await file.text())
        .replace(/<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<(title|desc|metadata)\b[\s\S]*?<\/\1>/g, "")
        .replace(/\s+/g, " ")
        .replace(/> </g, "><")
        .trim();
      const usable = text.startsWith("<svg") && text.length <= MOST_DRAWING;
      if (!usable) console.warn(`CMS: the icon ${address} cannot be used; the website shows its usual icon there.`);
      for (const place of places) {
        if (usable) place.iconFile = text;
        else delete place.iconFile;
      }
    }),
  );
}

/** The address of an uploaded file, such as a video. */
function fileAddress(ref) {
  const [, hash, ext] = /^file-([a-f0-9]+)-(\w+)$/.exec(ref) ?? [];
  if (!hash) throw new Error(`Unknown file reference: ${ref}`);
  return `${FILES}/${hash}.${ext}`;
}

/** Removes Sanity's own fields and empty values, and replaces pictures and files. */
function clean(value) {
  if (Array.isArray(value)) return value.map(clean).filter((v) => v !== undefined);
  if (typeof value === "string") return value.trim() || undefined;
  if (value === null || typeof value !== "object") return value ?? undefined;
  if (value.asset?._ref?.startsWith("file-")) return fileAddress(value.asset._ref);
  if (value.asset?._ref) return { ...(value._type === "photo" ? { type: "photo" } : {}), ...picture(value) };
  if (["image", "photo", "file"].includes(value._type)) return undefined; // a description without a picture
  if (value._type === "slug") return value.current;
  const out = {};
  if (value._type === "video") out.type = "video";
  if (value._id) out.id = value._id;
  for (const [key, v] of Object.entries(value)) {
    if (key.startsWith("_") || key === "orderRank") continue;
    if (key === "iconFile") {
      const address = v?.asset?._ref && drawing(v.asset._ref);
      if (address) drawings.set(address, [...(drawings.get(address) ?? []), out]);
      if (address) out.iconFile = ""; // keeps its place in the file; readDrawings puts the drawing in
      continue;
    }
    const cleaned = clean(v);
    if (cleaned !== undefined) out[key] = cleaned;
  }
  return out;
}

try {
  // a token (given only by studio/scripts/preview-drafts.ts) also shows drafts
  const token = process.env.SANITY_PREVIEW_TOKEN;
  const url = `${API}?${new URLSearchParams({ query: QUERY, perspective: token ? "drafts" : "published" })}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: token ? { Authorization: `Bearer ${token}` } : {} });
  if (!response.ok) throw new Error(`Sanity answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
  const { result } = await response.json();
  const content = clean(result);
  await readDrawings();
  const text = `${JSON.stringify({ ...content, images }, null, 1)}\n`;
  const before = await readFile(FILE, "utf8").catch(() => "");
  if (before.replace(/\r\n/g, "\n") !== text) await writeFile(FILE, text);
  const count = Object.values(content).reduce((n, v) => n + (Array.isArray(v) ? v.length : 1), 0);
  console.log(
    `CMS${process.env.SANITY_PREVIEW_TOKEN ? " (with drafts)" : ""}: ${count} entries and ${Object.keys(images).length} pictures${before ? "" : " (new file)"}`,
  );
} catch (error) {
  console.error(`CMS: could not read the content. ${error instanceof Error ? error.message : error}`);
  if (process.env.CI) process.exit(1);
  console.error("CMS: using the content from the last run.");
}
