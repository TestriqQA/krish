import type { ReactNode } from "react";
import { cx } from "@/lib/site";
import type { IconName } from "./Icon";

/* Drawings of a bus, a train and a station with every advertising placement numbered.
   The colours are CSS variables (--pl-…), so a concept can recolour them; the defaults suit a white page. */

/* ------------------------------------------------------------------ Drawing kit */

const LINE = "var(--pl-line, #c7c4ce)";
const GLASS = "var(--pl-glass, #f2f1f4)";
const INK = "var(--pl-ink, #2b2435)";
const PAPER = "var(--pl-paper, #fff)";
/** The chosen placement, and the wave across a wrapped vehicle. */
const PURPLE = "var(--pl-active, #693391)";
const WAVE = "var(--pl-wave, #ffc905)";
const GOLD = "#ffc905";
const T = "transition-[fill,stroke,opacity] duration-300";

/** Fill / stroke for an ad zone on a light surface, or inside a dark opening. */
const zone =
  (active: number) =>
  (i: number, onDark = false) =>
    active === i
      ? { fill: onDark ? GOLD : PURPLE, stroke: onDark ? GOLD : PURPLE, className: T }
      : { fill: onDark ? "#5a5563" : "var(--pl-zone, #efe8f6)", stroke: onDark ? "#9794a0" : "var(--pl-zone-line, #c5addc)", className: T };

export function Marker({ n, x, y, on, label, onSelect }: { n: number; x: number; y: number; on: boolean; label: string; onSelect: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group cursor-pointer outline-none"
    >
      <circle cx={x} cy={y} r="20" fill={GOLD} opacity={on ? 0.35 : 0} className={cx(T, "group-focus-visible:opacity-60")} />
      <circle cx={x} cy={y} r="13.5" fill={on ? GOLD : PAPER} stroke={on ? "var(--pl-marker-line, #ffc905)" : PURPLE} strokeWidth="2" className={T} />
      <text
        x={x}
        y={y + 4.6}
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="700"
        fill={on ? "#1b0c2b" : PURPLE}
        style={{ fontFamily: "var(--pl-font, var(--font-mono))" }}
      >
        {n}
      </text>
    </g>
  );
}

export const Leader = ({ x1, y1, x2, y2, on }: { x1: number; y1: number; x2: number; y2: number; on: boolean }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={on ? PURPLE : "var(--pl-zone-line, #c5addc)"}
    strokeWidth="1.5"
    strokeDasharray="3 4"
    strokeLinecap="round"
    className={T}
  />
);

/* ------------------------------------------------------------------ Scenes */

function BusScene({ active }: { active: number }) {
  const z = zone(active);
  return (
    <>
      <defs>
        <clipPath id="pl-bus-body">
          <rect x="48" y="76" width="606" height="164" rx="24" />
        </clipPath>
      </defs>
      <ellipse cx="351" cy="270" rx="318" ry="7" fill={INK} opacity="0.07" />
      <rect x="48" y="76" width="606" height="164" rx="24" fill={PAPER} />
      {/* 1 · exterior wrap */}
      <g clipPath="url(#pl-bus-body)">
        <rect x="48" y="172" width="606" height="68" {...z(0)} strokeWidth="0" />
        <path d="M48 224C220 178 380 252 654 190V240H48Z" fill={WAVE} opacity={active === 0 ? 0.95 : 0.4} className={T} />
      </g>
      <rect x="48" y="76" width="606" height="164" rx="24" fill="none" stroke={LINE} strokeWidth="2" />
      {/* 2 · window-top panels */}
      <rect x="174" y="83" width="456" height="10" rx="3" {...z(1)} strokeWidth="1.2" />
      {/* windshield, door, windows */}
      <rect x="58" y="98" width="42" height="86" rx="8" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      <rect x="112" y="98" width="50" height="132" rx="5" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      <line x1="137" y1="98" x2="137" y2="230" stroke={LINE} strokeWidth="1.5" />
      <rect x="174" y="98" width="456" height="66" rx="7" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      {/* 4 · seat backs */}
      {Array.from({ length: 6 }, (_, i) => 183 + 76 * i).map((x) => (
        <g key={x}>
          <rect x={x} y="141" width="26" height="23" rx="6" {...z(3)} strokeWidth="1.2" />
          <rect x={x + 33} y="141" width="26" height="23" rx="6" {...z(3)} strokeWidth="1.2" />
        </g>
      ))}
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={174 + 76 * i} y1="98" x2={174 + 76 * i} y2="164" stroke={LINE} strokeWidth="1.5" />
      ))}
      {/* 3 · grab handles on the rail */}
      <line x1="184" y1="109" x2="620" y2="109" stroke="#9794a0" strokeWidth="2" strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => 204 + 56 * i).map((x) => (
        <g key={x}>
          <line x1={x} y1="109" x2={x} y2="118" stroke="#9794a0" strokeWidth="1.5" />
          <rect x={x - 6} y="118" width="12" height="13" rx="3" {...z(2)} strokeWidth="1.2" />
        </g>
      ))}
      {/* wheels */}
      {[214, 548].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="240" r="37" fill={PAPER} />
          <path d={`M${cx - 37} 240a37 37 0 0 1 74 0`} fill="none" stroke={LINE} strokeWidth="2" />
          <circle cx={cx} cy="240" r="27" fill={INK} />
          <circle cx={cx} cy="240" r="11" fill={LINE} />
          <circle cx={cx} cy="240" r="4" fill="#6d6e71" />
        </g>
      ))}
      <rect x="50" y="204" width="9" height="14" rx="3" fill={GOLD} />
      <rect x="644" y="198" width="8" height="20" rx="3" fill="#d92d20" opacity="0.65" />
    </>
  );
}

function TrainScene({ active }: { active: number }) {
  const z = zone(active);
  const wrap = active === 1;
  return (
    <>
      <defs>
        <clipPath id="pl-train-body">
          <rect x="24" y="64" width="672" height="178" rx="12" />
        </clipPath>
      </defs>
      <line x1="10" y1="265" x2="710" y2="265" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      <rect x="44" y="52" width="632" height="14" rx="7" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      {/* 2 · full exterior wrap tints the whole coach */}
      <rect x="24" y="64" width="672" height="178" rx="12" fill={wrap ? PURPLE : PAPER} stroke={wrap ? PURPLE : LINE} strokeWidth="2" className={T} />
      <g clipPath="url(#pl-train-body)">
        <path d="M24 214C200 150 420 250 696 150V242H24Z" fill={WAVE} opacity={wrap ? 0.95 : 0} className={T} />
        {/* 1 · below-window band, between the doors */}
        {[
          [24, 68],
          [176, 142],
          [402, 142],
          [628, 68],
        ].map(([x, w]) => (
          <rect key={x} x={x} y="162" width={w} height="60" {...z(0)} strokeWidth="1.2" opacity={wrap ? 0 : 1} />
        ))}
      </g>
      {/* windows */}
      {[
        [40, 40],
        [190, 114],
        [416, 114],
        [642, 40],
      ].map(([x, w]) => (
        <rect key={x} x={x} y="98" width={w} height="50" rx="5" fill={GLASS} stroke={wrap ? "#a481c6" : LINE} strokeWidth="1.5" className={T} />
      ))}
      {/* open doorways */}
      {[92, 318, 544].map((x, i) => (
        <g key={x}>
          <rect x={x} y="84" width="84" height="148" rx="4" fill={INK} />
          <line x1={x + 42} y1="84" x2={x + 42} y2="232" stroke="#9794a0" strokeWidth="2.5" />
          {i === 1 && (
            <>
              {/* 3 · digital screens */}
              <rect x={x + 7} y="92" width="29" height="19" rx="2" {...z(2, true)} strokeWidth="1.2" />
              <rect x={x + 48} y="92" width="29" height="19" rx="2" {...z(2, true)} strokeWidth="1.2" />
            </>
          )}
          {i === 2 && (
            <>
              {/* 4 · interior panels */}
              <rect x={x + 9} y="126" width="24" height="33" rx="2" {...z(3, true)} strokeWidth="1.2" />
              <rect x={x + 51} y="126" width="24" height="33" rx="2" {...z(3, true)} strokeWidth="1.2" />
            </>
          )}
        </g>
      ))}
      {/* bogies */}
      {[
        [92, 78],
        [550, 78],
      ].map(([x, w]) => (
        <rect key={x} x={x} y="242" width={w} height="7" rx="3.5" fill="#5a5563" />
      ))}
      {[106, 156, 564, 614].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="252" r="13" fill={INK} />
          <circle cx={cx} cy="252" r="5" fill={LINE} />
        </g>
      ))}
    </>
  );
}

function StationScene({ active }: { active: number }) {
  const z = zone(active);
  const person = (x: number, y: number) => (
    <g key={`${x}-${y}`} fill={LINE}>
      <circle cx={x} cy={y} r="6.5" />
      <rect x={x - 7.5} y={y + 9} width="15" height="27" rx="7" />
    </g>
  );
  return (
    <>
      <line x1="10" y1="277" x2="710" y2="277" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      <rect x="36" y="62" width="648" height="215" fill={PAPER} stroke={LINE} strokeWidth="1.5" />
      <rect x="16" y="50" width="688" height="14" rx="3" fill="var(--pl-roof, #e4e2e8)" />
      {/* 1 · fascia signboard */}
      <rect x="52" y="74" width="616" height="36" rx="3" {...z(0)} strokeWidth="1.2" />
      <path d="M52 110V96C200 76 360 118 668 82V110Z" fill={WAVE} opacity={active === 0 ? 0.95 : 0.4} className={T} />
      {/* columns */}
      {[52, 250, 446, 656].map((x) => (
        <rect key={x} x={x} y="110" width="12" height="167" fill={GLASS} stroke={LINE} strokeWidth="1.2" />
      ))}
      {/* bay 1 — ticket counters with 2 · displays above */}
      <rect x="76" y="210" width="162" height="67" fill="var(--pl-counter, #f9f8fa)" stroke={LINE} strokeWidth="1.5" />
      {[84, 166].map((x) => (
        <g key={x}>
          <rect x={x} y="124" width="64" height="32" rx="2.5" {...z(1)} strokeWidth="1.2" />
          <rect x={x} y="164" width="64" height="46" rx="3" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
        </g>
      ))}
      {/* bay 2 — 3 · illuminated board */}
      <rect x="279" y="121" width="146" height="113" rx="7" fill={GOLD} opacity={active === 2 ? 0.4 : 0} className={T} />
      <rect x="286" y="128" width="132" height="99" rx="3" {...z(2)} strokeWidth="1.2" />
      <rect x="300" y="251" width="104" height="7" rx="3.5" fill={LINE} />
      <path d="M310 258v19M394 258v19" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      {/* bay 3 — 4 · LED hoarding on a pole */}
      <rect x="552" y="198" width="8" height="79" fill={LINE} />
      <rect x="484" y="122" width="144" height="80" rx="5" fill={INK} />
      <rect x="491" y="129" width="130" height="66" rx="2" {...z(3, true)} strokeWidth="0" />
      {person(204, 238)}
      {person(470, 240)}
      {person(602, 240)}
    </>
  );
}

/* ------------------------------------------------------------------ Content */

type Spot = { title: string; where: string; text: string; formatId: string; x: number; y: number; leader?: [number, number, number, number] };
type Scene = { id: string; label: string; caption: string; icon: IconName; draw: (active: number) => ReactNode; spots: Spot[] };

export const SCENES: Scene[] = [
  {
    id: "bus",
    label: "On a bus",
    caption: "N.M.M.T. and MSRTC buses",
    icon: "bus",
    draw: (a) => <BusScene active={a} />,
    spots: [
      {
        title: "Exterior full wrap",
        where: "N.M.M.T.",
        text: "The whole bus body becomes your canvas, seen by everyone on the road.",
        formatId: "nmmt-exterior-wrap",
        x: 402,
        y: 206,
      },
      {
        title: "Window-top panels",
        where: "N.M.M.T.",
        text: "Panels above the windows, at eye level for standing passengers.",
        formatId: "nmmt-interior",
        x: 566,
        y: 44,
        leader: [566, 58, 566, 83],
      },
      {
        title: "Grab handles",
        where: "MSRTC · N.M.M.T.",
        text: "In the passenger's hand for the whole ride — 12 handles on every MSRTC bus.",
        formatId: "msrtc-grab-handles",
        x: 372,
        y: 44,
        leader: [372, 58, 372, 117],
      },
      {
        title: "Seat backs",
        where: "N.M.M.T.",
        text: "Directly in front of seated passengers, for as long as they sit.",
        formatId: "nmmt-interior",
        x: 230,
        y: 44,
        leader: [230, 58, 230, 140],
      },
    ],
  },
  {
    id: "train",
    label: "On a local train",
    caption: "Central and Western Railway locals",
    icon: "train",
    draw: (a) => <TrainScene active={a} />,
    spots: [
      {
        title: "Below-window wrap",
        where: "Central · Western Railway",
        text: "Exterior branding along non-AC locals — 20 trains across the two lines.",
        formatId: "wr-non-ac-wrap",
        x: 247,
        y: 192,
      },
      {
        title: "Full exterior wrap",
        where: "Central Railway · AC local",
        text: "The complete exterior of an AC local, on a corridor of about 121 km.",
        formatId: "cr-ac-local",
        x: 140,
        y: 30,
        leader: [140, 44, 140, 64],
      },
      {
        title: "Digital screens",
        where: "Western Railway",
        text: "27-inch screens inside non-AC locals: 960 in all, playing 10-second spots.",
        formatId: "wr-in-train-screens",
        x: 360,
        y: 30,
        leader: [360, 44, 360, 91],
      },
      {
        title: "Interior panels",
        where: "Central Railway · AC local",
        text: "Side panels and route-map branding inside the AC local.",
        formatId: "cr-ac-local",
        x: 586,
        y: 30,
        leader: [586, 44, 586, 125],
      },
    ],
  },
  {
    id: "station",
    label: "At a station",
    caption: "Bus stations, railway stations and metro stations",
    icon: "building",
    draw: (a) => <StationScene active={a} />,
    spots: [
      {
        title: "Signboard branding",
        where: "MSRTC bus stations",
        text: "Large-format branding across the station front and waiting areas.",
        formatId: "msrtc-bus-stand-branding",
        x: 360,
        y: 92,
      },
      {
        title: "Ticket-counter displays",
        where: "Western Railway",
        text: "32-inch screens above ticket counters in 77 stations, Mumbai to Surat.",
        formatId: "wr-station-displays",
        x: 157,
        y: 140,
      },
      {
        title: "Illuminated boards",
        where: "Nagpur Metro",
        text: "Backlit boards on platforms and concourses — 829 across 36 stations.",
        formatId: "nagpur-platform-boards",
        x: 352,
        y: 178,
      },
      {
        title: "Digital LED hoardings",
        where: "MSRTC bus stations",
        text: "Big-screen digital displays running 10-second spots.",
        formatId: "msrtc-digital-led",
        x: 556,
        y: 162,
      },
    ],
  },
];
