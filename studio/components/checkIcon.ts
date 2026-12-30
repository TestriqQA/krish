import { evenLines } from "../../src/components/shared/ownIcon";

/** Icons become part of every page that shows them, so they have to stay small (the same limit as in scripts/pull-content.mjs). */
const MOST = 12_000;
/** The drawing is measured on a canvas with four points for each unit of the icon's grid of 24. */
const SCALE = 4;
const SIZE = 24 * SCALE;

export const iconAddress = (ref: string | undefined, { projectId, dataset }: { projectId?: string; dataset?: string }) => {
  const [, hash, size, ext] = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref ?? "") ?? [];
  return hash ? { svg: ext === "svg", url: `https://cdn.sanity.io/images/${projectId}/${dataset}/${hash}-${size}.${ext}` } : undefined;
};

const files = new Map<string, Promise<string>>();
/** The text of an uploaded SVG file. A file never changes under the same address, so it is read once. */
export function readIcon(url: string) {
  const known = files.get(url);
  if (known) return known;
  const file = fetch(url)
    .then((answer) => (answer.ok ? answer.text() : Promise.reject(new Error(`${answer.status}`))))
    .then((text) => text.slice(Math.max(0, text.indexOf("<svg"))).trim());
  files.set(url, file);
  file.catch(() => files.delete(url));
  return file;
}

export type Verdict = {
  /** The icon would not work: it cannot be published. */
  problem?: string;
  /** It works, but looks different from the others. */
  advice?: string;
};

/** Says whether a drawing will look like the website's own icons. */
export async function checkIcon(svg: string): Promise<Verdict> {
  if (!svg.startsWith("<svg")) return { problem: "This is not an SVG drawing. Please upload another file." };
  if (svg.length > MOST) return { problem: "This drawing is too detailed for an icon. Please use a simple one, for example from lucide.dev." };
  if (/<(image|text|foreignObject|script)\b/i.test(svg))
    return { problem: "This file contains a photograph or letters. An icon may only have simple lines and shapes, for example from lucide.dev." };
  if (typeof document === "undefined") return {}; // checked on the command line: nothing can be drawn there
  return judge(await draw(evenLines(svg, 1.6)));
}

async function draw(svg: string) {
  const picture = new Image();
  picture.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  await picture.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const paper = canvas.getContext("2d", { willReadFrequently: true })!;
  const ratio = SIZE / Math.max(picture.naturalWidth, picture.naturalHeight, 1);
  const [w, h] = [picture.naturalWidth * ratio, picture.naturalHeight * ratio];
  paper.drawImage(picture, (SIZE - w) / 2, (SIZE - h) / 2, w, h);
  return paper.getImageData(0, 0, SIZE, SIZE).data;
}

function judge(points: Uint8ClampedArray): Verdict {
  const filled = (x: number, y: number) => x >= 0 && y >= 0 && x < SIZE && y < SIZE && points[(y * SIZE + x) * 4 + 3] > 127;
  let [area, outline, colours] = [0, 0, 0];
  let first: number | undefined;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!filled(x, y)) continue;
      area++;
      if (!filled(x - 1, y) || !filled(x + 1, y) || !filled(x, y - 1) || !filled(x, y + 1)) outline++;
      const at = (y * SIZE + x) * 4;
      if (points[at + 3] < 240) continue; // the soft edge of a line
      first ??= at;
      if ([0, 1, 2].some((i) => Math.abs(points[at + i] - points[first! + i]) > 48)) colours++;
    }
  }
  if (area < 40) return { problem: "Nothing can be seen in this drawing. Please upload another file." };
  if (area > SIZE * SIZE * 0.85)
    return { problem: "This icon has a background, so the website would show a filled square. Please use one with a transparent background." };
  if (colours > area * 0.03)
    return {
      problem: "This icon has more than one colour. The website shows icons in one colour, so its details would get lost. Please use a simple line icon.",
    };
  // the mean thickness of everything that is drawn, on a grid of 24; the website's own lines have about 1.6
  if ((2 * area) / outline / SCALE > 3)
    return { advice: "This icon is a filled shape and will look heavier than the others. A line icon fits better, for example from lucide.dev." };
  return {};
}
