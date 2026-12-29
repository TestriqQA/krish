/**
 * Turns the form "Website design" in the CMS into CSS. The page of Concept 2 puts it after its own stylesheet,
 * so an empty form changes nothing.
 *
 * The team picks three colours; every other shade keeps its distance to them, as in the original design.
 */
import { design } from "./cms";

/** The colours of globals.css (@theme). The first of each group is the one that can be chosen. */
export const PALETTE = {
  main: {
    "brand-600": "#693391",
    "brand-50": "#f8f5fb",
    "brand-100": "#efe8f6",
    "brand-200": "#dfd1ec",
    "brand-300": "#c5addc",
    "brand-400": "#a481c6",
    "brand-500": "#8658ae",
    "brand-700": "#57297a",
    "brand-800": "#432060",
    "brand-900": "#2e1645",
    "brand-950": "#1b0c2b",
  },
  accent: {
    "gold-400": "#ffc905",
    "gold-50": "#fffbea",
    "gold-100": "#fff3c2",
    "gold-200": "#ffe685",
    "gold-300": "#ffd84a",
    "gold-500": "#edb500",
    "gold-600": "#c99700",
    "gold-700": "#9a7200",
    "gold-800": "#7a5a00",
  },
  background: {
    night: "#120a1c",
    deep: "#0d0716",
    panel: "#170d26",
    card: "#1c1030",
    raised: "#241338",
  },
} as const;

/* ------------------------------------------------------------------ Colours, in OKLCH: lightness, strength and hue as people see them */

type Lch = [lightness: number, chroma: number, hue: number];

function toLch(hex: string): Lch {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(x, y), Math.atan2(y, x)];
}

function toHex([lightness, chroma, hue]: Lch): string {
  const x = chroma * Math.cos(hue);
  const y = chroma * Math.sin(hue);
  const l = (lightness + 0.3963377774 * x + 0.2158037573 * y) ** 3;
  const m = (lightness - 0.1055613458 * x - 0.0638541728 * y) ** 3;
  const s = (lightness - 0.0894841775 * x - 1.291485548 * y) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  // a colour that no screen can show loses strength, not its hue
  if (chroma > 0.001 && rgb.some((c) => c < -0.0005 || c > 1.0005)) return toHex([lightness, chroma * 0.96, hue]);
  return `#${rgb
    .map((c) => Math.min(1, Math.max(0, c)))
    .map((c) => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)))
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")}`;
}

/** The shade that stands to `chosen` as `shade` stands to `original`. */
export function follow(shade: string, original: string, chosen: string): string {
  if (shade === original) return chosen;
  const [a, o, c] = [toLch(shade), toLch(original), toLch(chosen)];
  const lightness = a[0] > o[0] ? c[0] + ((a[0] - o[0]) * (1 - c[0])) / (1 - o[0]) : (a[0] * c[0]) / o[0];
  return toHex([lightness, (a[1] * c[1]) / o[1], c[2] + a[2] - o[2]]);
}

/* ------------------------------------------------------------------ The CSS */

const isColour = (value: string | undefined): value is string => /^#[0-9a-f]{6}$/i.test(value ?? "");

const HEADING_SIZE: Record<string, number> = { small: 0.86, large: 1.1 };
const TEXT_SIZE: Record<string, number> = { small: 0.94, large: 1.08 };
/** The corners of globals.css and Tailwind: xl to 4xl for cards and pictures, `field` for forms. */
const CORNERS: Record<string, { xl: string; "2xl": string; "3xl": string; "4xl": string; field: string }> = {
  slight: { xl: "0.25rem", "2xl": "0.375rem", "3xl": "0.5rem", "4xl": "0.625rem", field: "6px" },
  square: { xl: "0px", "2xl": "0px", "3xl": "0px", "4xl": "0px", field: "0px" },
};

function build(d: NonNullable<typeof design>): string {
  const root: string[] = [];
  for (const group of ["main", "accent", "background"] as const) {
    const chosen = d[group];
    const shades = Object.entries(PALETTE[group]);
    const original = shades[0][1];
    if (isColour(chosen) && chosen.toLowerCase() !== original) {
      root.push(...shades.map(([name, shade]) => `--color-${name}:${follow(shade, original, chosen.toLowerCase())}`));
    }
  }
  if (["600", "800"].includes(d.headingWeight ?? "")) root.push(`--display-weight:${d.headingWeight}`);
  if (d.headingLetters === "normal") root.push("--display-case:none");
  if (HEADING_SIZE[d.headingSize ?? ""]) root.push(`--heading-scale:${HEADING_SIZE[d.headingSize!]}`);
  if (TEXT_SIZE[d.textSize ?? ""]) root.push(`--text-scale:${TEXT_SIZE[d.textSize!]}`);

  const corners = CORNERS[d.corners ?? ""];
  if (corners) for (const size of ["xl", "2xl", "3xl", "4xl"] as const) root.push(`--radius-${size}:${corners[size]}`);

  return [
    root.length > 0 && `:root{${root.join(";")}}`,
    corners && `.theme-c2{--radius:${corners.field}}`,
    // nested, so these rules reach only this design; "<" could end the style element
    d.css && !d.css.includes("<") && `.theme-c2{${d.css}}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const themeCss = design ? build(design) : "";
/** The colour of the browser's own bar on phones. */
export const themeColour = isColour(design?.main) ? design.main : PALETTE.main["brand-600"];
