"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { cities, networks, type City, type NetworkId } from "@/content/site";
import { cx } from "@/lib/site";

/* ------------------------------------------------------------------ Projection
   Simple equirectangular projection, corrected for Maharashtra's latitude.
   Cities are plotted from their real coordinates. The state outline is a simplified,
   stylised boundary for presentation — production will use official boundary data.   */
const K = 96;
const LON0 = 72.5;
const LAT0 = 22.15;
const COS = 0.946;
export const MAP_W = 770;
export const MAP_H = 636;
const px = (lon: number) => +((lon - LON0) * COS * K).toFixed(1);
const py = (lat: number) => +((LAT0 - lat) * K).toFixed(1);

type P = readonly [lon: number, lat: number];

// Clockwise from the north-west coast: Gujarat → Madhya Pradesh → Chhattisgarh → Telangana → Karnataka → Goa → Konkan coast.
// prettier-ignore
const BOUNDARY: readonly P[] = [
  [72.74, 20.13], [72.98, 20.12], [73.22, 20.1], [73.26, 20.34], [73.42, 20.46], [73.46, 20.66], [73.76, 20.58],
  [73.92, 20.72], [73.94, 20.93], [73.68, 21.1], [73.8, 21.36], [73.8, 21.62], [73.88, 21.88], [74.24, 22.03],
  [74.42, 21.98], [74.56, 21.72], [74.9, 21.62], [75.15, 21.55], [75.32, 21.4], [75.62, 21.38], [76.02, 21.42],
  [76.12, 21.22], [76.26, 21.1], [76.55, 21.14], [76.66, 21.3], [76.76, 21.52], [76.84, 21.68], [77.12, 21.73],
  [77.42, 21.7], [77.56, 21.5], [77.9, 21.44], [78.2, 21.58], [78.5, 21.53], [78.85, 21.56], [79.2, 21.66],
  [79.52, 21.63], [79.72, 21.6], [79.96, 21.62], [80.12, 21.55], [80.36, 21.6], [80.62, 21.32], [80.56, 21.08],
  [80.58, 20.88], [80.72, 20.74], [80.62, 20.5], [80.56, 20.28], [80.5, 20.02], [80.66, 19.76], [80.88, 19.52],
  [80.8, 19.26], [80.56, 19.1], [80.36, 18.86], [80.28, 18.72], [79.96, 18.83], [79.92, 19.02], [79.95, 19.3],
  [79.82, 19.56], [79.5, 19.54], [79.2, 19.52], [78.92, 19.6], [78.86, 19.78], [78.45, 19.78], [78.36, 19.46],
  [78.06, 19.28], [77.86, 19.1], [77.86, 18.9], [77.74, 18.76], [77.74, 18.58], [77.64, 18.45], [77.34, 18.36],
  [77.24, 18.16], [77.05, 18.05], [76.9, 17.94], [76.74, 17.76], [76.5, 17.65], [76.4, 17.4], [76.18, 17.3],
  [75.92, 17.35], [75.66, 17.3], [75.6, 17.05], [75.5, 16.9], [75.24, 16.86], [74.94, 16.9], [74.84, 16.78],
  [74.66, 16.62], [74.46, 16.55], [74.3, 16.45], [74.42, 16.3], [74.46, 16.1], [74.38, 15.9], [74.3, 15.75],
  [74.1, 15.65], [73.95, 15.72], [73.8, 15.75], [73.68, 15.72], [73.63, 15.86], [73.46, 16.06], [73.37, 16.38],
  [73.33, 16.56], [73.29, 16.98], [73.22, 17.29], [73.19, 17.48], [73.09, 17.81], [73.01, 18.05], [72.96, 18.3],
  [72.9, 18.45], [72.87, 18.64], [72.93, 18.8], [72.81, 18.9], [72.8, 19.13], [72.78, 19.33], [72.73, 19.46],
  [72.72, 19.62], [72.65, 19.83], [72.71, 19.97],
];

/** Closed path with softly rounded corners (quadratic curves through edge midpoints). */
function smoothClosed(points: readonly P[]) {
  const pts = points.map(([lon, lat]) => [px(lon), py(lat)] as const);
  const mid = (a: readonly [number, number], b: readonly [number, number]) => [+((a[0] + b[0]) / 2).toFixed(1), +((a[1] + b[1]) / 2).toFixed(1)];
  const n = pts.length;
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${start[0]} ${start[1]}`;
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n]);
    d += `Q${pts[i][0]} ${pts[i][1]} ${m[0]} ${m[1]}`;
  }
  return d + "Z";
}
const line = (points: readonly P[]) => points.map(([lon, lat], i) => `${i ? "L" : "M"}${px(lon)} ${py(lat)}`).join("");

const STATE = smoothClosed(BOUNDARY);
// Western Railway: Mumbai → Surat (station displays run the length of this corridor)
const WR = line([
  [72.83, 18.94],
  [72.86, 19.23],
  [72.81, 19.46],
  [72.76, 19.7],
  [72.74, 19.99],
  [72.91, 20.37],
  [72.93, 20.61],
  [72.92, 20.95],
  [72.83, 21.17],
]);
// Central Railway: CSMT → Kalyan → Kasara, and Kalyan → Karjat
const CR =
  line([
    [72.84, 18.94],
    [72.98, 19.19],
    [73.13, 19.24],
    [73.47, 19.65],
  ]) +
  line([
    [73.13, 19.24],
    [73.32, 18.91],
  ]);
const SURAT = { x: px(72.83), y: py(21.17) };

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(2)}%`;

const TONES = {
  light: {
    "--map-dot": "#cdbbe0",
    "--map-dot-dim": "#e3dcea",
    "--map-outline": "rgb(105 51 145 / 0.28)",
    "--map-line": "#693391",
    "--node-on": "#693391",
    "--node-ring": "#ffc905",
    "--node-off": "#c7c4ce",
    "--node-lit": "#ffc905",
    "--map-label": "#1d1626",
    "--map-label-dim": "#6f6c78",
    "--tip-bg": "#1d1626",
    "--tip-fg": "#ffffff",
  },
  dark: {
    "--map-dot": "rgb(255 255 255 / 0.2)",
    "--map-dot-dim": "rgb(255 255 255 / 0.09)",
    "--map-outline": "color-mix(in srgb, var(--color-gold-400) 30%, transparent)",
    "--map-line": "var(--color-gold-400)",
    "--node-on": "var(--color-gold-400)",
    "--node-ring": "color-mix(in srgb, var(--color-gold-400) 35%, transparent)",
    "--node-off": "rgb(255 255 255 / 0.28)",
    "--node-lit": "#ffffff",
    "--map-label": "#ffffff",
    "--map-label-dim": "rgb(255 255 255 / 0.62)",
    "--tip-bg": "#ffffff",
    "--tip-fg": "#1d1626",
  },
} as const;

type Props = {
  tone?: keyof typeof TONES;
  /** Highlight only the places where this network is present. */
  active?: NetworkId | null;
  /** Finer control than `active`: return true for the cities to highlight. */
  cityFilter?: (city: City) => boolean;
  /** Which rail corridors to draw at full strength (defaults to following `active`). */
  rail?: { western: boolean; central: boolean };
  /** Unique id when more than one map is on a page. */
  id?: string;
  className?: string;
};

const LABEL_POS = {
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2 text-right",
  top: "bottom-full left-1/2 mb-1.5 -translate-x-1/2 text-center",
  bottom: "top-full left-1/2 mt-1.5 -translate-x-1/2 text-center",
} as const;

/** Every city with its place on the map, as a part of the width and the height. */
const places = cities.map((city) => ({ city, x: px(city.lon) / MAP_W, y: py(city.lat) / MAP_H }));

/** The city next to the pointer. Around Mumbai the dots are close together, so the nearest one counts. */
function cityNear(e: MouseEvent<HTMLElement>, reach: number) {
  const map = e.currentTarget.getBoundingClientRect();
  let nearest: string | null = null;
  for (const { city, x, y } of places) {
    const distance = Math.hypot(e.clientX - map.left - x * map.width, e.clientY - map.top - y * map.height);
    if (distance > reach) continue;
    reach = distance;
    nearest = city.id;
  }
  return nearest;
}

/** The city under the mouse, or else the one that was clicked, lights up and shows its networks. */
export function MaharashtraMap({ tone = "light", active = null, cityFilter, rail, id = "mh", className }: Props) {
  const railOn = (n: NetworkId) => (rail ? (n === "western-railway" ? rail.western : rail.central) : !active || active === n);
  const [picked, setPicked] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const shown = over ?? picked;
  const box = useRef<HTMLDivElement>(null);

  // a click beside the map, or Escape, lets go of the city
  useEffect(() => {
    if (!picked) return;
    const onClick = (e: Event) => !box.current?.contains(e.target as Node) && setPicked(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPicked(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [picked]);

  function pick(e: MouseEvent<HTMLElement>) {
    const byKeyboard = e.detail === 0;
    const city = byKeyboard ? ((e.target as HTMLElement).closest("button")?.dataset.city ?? null) : cityNear(e, 26);
    setPicked((now) => (now === city ? null : city));
  }

  const dimDots = cityFilter ? !cities.every(cityFilter) : !!active && active !== "msrtc";
  return (
    <div
      ref={box}
      onClick={pick}
      onPointerMove={(e) => e.pointerType === "mouse" && setOver(cityNear(e, 16))}
      onPointerLeave={() => setOver(null)}
      className={cx("relative w-full select-none", className)}
      style={{ aspectRatio: `${MAP_W} / ${MAP_H}`, ...(TONES[tone] as CSSProperties) }}
    >
      <svg
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        className="absolute inset-0 size-full overflow-visible"
        role="img"
        aria-label="Coverage map of Maharashtra showing the cities and corridors where Krish Outdoor Media has advertising media"
      >
        <defs>
          <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1.7" fill={dimDots ? "var(--map-dot-dim)" : "var(--map-dot)"} />
          </pattern>
        </defs>
        <path d={STATE} fill={`url(#${id}-dots)`} />
        <path d={STATE} fill="none" stroke="var(--map-outline)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        {/* rail corridors */}
        <path
          d={WR}
          fill="none"
          stroke="var(--map-line)"
          strokeWidth="2"
          strokeDasharray="1 5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={railOn("western-railway") ? 0.9 : 0.15}
        />
        <path
          d={CR}
          fill="none"
          stroke="var(--map-line)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={railOn("central-railway") ? 0.9 : 0.15}
        />
      </svg>

      {/* Surat — end of the Western Railway station-display corridor (outside the state) */}
      <div
        className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center"
        style={{ left: pct(SURAT.x, MAP_W), top: pct(SURAT.y, MAP_H), opacity: railOn("western-railway") ? 1 : 0.3 }}
      >
        <span className="block size-2 rounded-full border-2 border-(--map-line) bg-transparent" />
        <span className="absolute left-full ml-2 whitespace-nowrap text-[length:var(--map-text-sm,0.68rem)] font-medium leading-none text-(--map-label-dim) sm:text-[length:var(--map-text,0.72rem)]">
          Surat
        </span>
      </div>

      {places.map(({ city: c, x, y }) => {
        const on = cityFilter ? cityFilter(c) : !active || c.networks.includes(active);
        const present = networks.filter((n) => c.networks.includes(n.id)).map((n) => n.name);
        const lit = c.id === shown;
        return (
          <div
            key={c.id}
            className={cx(
              "absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200",
              lit ? "z-20" : on ? "z-10" : "z-0",
              shown && !lit && "opacity-45",
            )}
            style={{ left: pct(x, 1), top: pct(y, 1) }}
          >
            <button
              type="button"
              data-city={c.id}
              aria-label={`${c.name}: ${present.join(", ")}`}
              aria-pressed={c.id === picked}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPicked(c.id)}
              className="relative grid size-6 cursor-pointer place-items-center rounded-full"
              style={{ "--focus": "var(--node-on)" } as CSSProperties}
            >
              {on && c.major && !lit && <span className="map-pulse absolute size-2.5 rounded-full bg-(--node-on)" aria-hidden="true" />}
              <span
                className={cx(
                  "relative block rounded-full transition-[background-color,box-shadow] duration-200",
                  lit
                    ? "size-3 bg-(--node-lit) shadow-[0_0_0_4px_var(--node-on),0_0_0_9px_var(--node-ring)]"
                    : cx(
                        c.major ? "size-2.5" : "size-[0.42rem]",
                        on ? "bg-(--node-on)" : "bg-(--node-off)",
                        c.major && on && "shadow-[0_0_0_3px_var(--node-ring)]",
                      ),
                )}
              />
            </button>
            {/* always-visible label for the main cities; smaller places show theirs on large screens */}
            {(c.labelPhone
              ? ([
                  [c.label ?? "right", "max-sm:hidden"],
                  [c.labelPhone, "sm:hidden"],
                ] as const)
              : ([[c.label ?? "right", ""]] as const)
            ).map(([pos, show]) => (
              <span
                key={pos}
                className={cx(
                  "pointer-events-none absolute whitespace-nowrap text-[length:var(--map-text-sm,0.68rem)] leading-none transition-colors sm:text-[length:var(--map-text,0.74rem)]",
                  LABEL_POS[pos],
                  show,
                  c.major ? "font-semibold" : "hidden font-medium lg:block",
                  on ? (c.major ? "text-(--map-label)" : "text-(--map-label-dim)") : "text-(--map-label-dim) opacity-60",
                  lit && "invisible",
                )}
              >
                {c.name}
              </span>
            ))}
            {/* what is available there; near the sides of the map the box opens inwards */}
            {lit && (
              <span
                aria-hidden="true"
                className={cx(
                  "pointer-events-none absolute bottom-full mb-2.5 w-max rounded-lg bg-(--tip-bg) px-2.5 py-2 text-left leading-snug text-(--tip-fg) shadow-xl",
                  x < 0.25 ? "-left-1.5" : x > 0.75 ? "-right-1.5" : "left-1/2 -translate-x-1/2",
                )}
              >
                <strong className="block text-[length:var(--map-tip,0.8rem)] font-semibold">{c.name}</strong>
                {present.map((name) => (
                  <span key={name} className="block text-[length:var(--map-tip-sm,0.72rem)] opacity-75">
                    {name}
                  </span>
                ))}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
