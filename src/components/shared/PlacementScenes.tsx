import type { ReactNode } from "react";
import type { NetworkId } from "@/content/site";
import { cx } from "@/lib/site";
import type { IconName } from "./Icon";

/* Drawings of every kind of media, with each advertising placement numbered: MSRTC, the railways, N.M.M.T. and Nagpur Metro.
   The colours are CSS variables (--pl-…), so a theme can recolour them; the defaults suit a white page. */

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
  (active: string) =>
  (id: string, onDark = false) =>
    active === id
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

const Person = ({ x, y }: { x: number; y: number }) => (
  <g fill={LINE}>
    <circle cx={x} cy={y} r="6.5" />
    <rect x={x - 7.5} y={y + 9} width="15" height="27" rx="7" />
  </g>
);

/* ------------------------------------------------------------------ Scenes */

const BUS_BAYS = Array.from({ length: 6 }, (_, i) => 183 + 76 * i);

/** A city bus with all its placements, or an MSRTC bus, where only the grab handles carry advertising. */
function BusScene({ active, name, handlesOnly = false }: { active: string; name: string; handlesOnly?: boolean }) {
  const z = zone(active);
  const seat = handlesOnly ? { fill: GLASS, stroke: LINE } : z("seats");
  return (
    <>
      <defs>
        <clipPath id="pl-bus-body">
          <rect x="48" y="76" width="606" height="164" rx="24" />
        </clipPath>
      </defs>
      <ellipse cx="351" cy="270" rx="318" ry="7" fill={INK} opacity="0.07" />
      <rect x="48" y="76" width="606" height="164" rx="24" fill={PAPER} />
      <g clipPath="url(#pl-bus-body)">
        {handlesOnly ? (
          <rect x="48" y="184" width="606" height="56" fill="#c4323a" opacity="0.55" />
        ) : (
          <>
            <rect x="48" y="172" width="606" height="68" {...z("wrap")} strokeWidth="0" />
            <path d="M48 224C220 178 380 252 654 190V240H48Z" fill={WAVE} opacity={active === "wrap" ? 0.95 : 0.4} className={T} />
          </>
        )}
      </g>
      <text x="318" y="217" textAnchor="middle" fontSize="17" fontWeight="700" letterSpacing="2" fill={active === "wrap" ? "#1b0c2b" : "#fff"} className={T}>
        {name}
      </text>
      <rect x="48" y="76" width="606" height="164" rx="24" fill="none" stroke={LINE} strokeWidth="2" />
      {!handlesOnly && <rect x="174" y="83" width="456" height="10" rx="3" {...z("tops")} strokeWidth="1.2" />}
      {/* windshield, door, windows */}
      <rect x="58" y="98" width="42" height="86" rx="8" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      <rect x="112" y="98" width="50" height="132" rx="5" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      <line x1="137" y1="98" x2="137" y2="230" stroke={LINE} strokeWidth="1.5" />
      <rect x="174" y="98" width="456" height="66" rx="7" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      {BUS_BAYS.map((x) => (
        <g key={x}>
          <rect x={x} y="141" width="26" height="23" rx="6" {...seat} strokeWidth="1.2" />
          <rect x={x + 33} y="141" width="26" height="23" rx="6" {...seat} strokeWidth="1.2" />
        </g>
      ))}
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={174 + 76 * i} y1="98" x2={174 + 76 * i} y2="164" stroke={LINE} strokeWidth="1.5" />
      ))}
      {/* grab handles on the rail */}
      <line x1="184" y1="109" x2="620" y2="109" stroke="#9794a0" strokeWidth="2" strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => 204 + 56 * i).map((x) => (
        <g key={x}>
          <line x1={x} y1="109" x2={x} y2="118" stroke="#9794a0" strokeWidth="1.5" />
          <rect x={x - 6} y="118" width="12" height="13" rx="3" {...z("handles")} strokeWidth="1.2" />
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

function TrainScene({ active }: { active: string }) {
  const z = zone(active);
  const wrap = active === "wrap";
  return (
    <>
      <defs>
        <clipPath id="pl-train-body">
          <rect x="24" y="64" width="672" height="178" rx="12" />
        </clipPath>
      </defs>
      <line x1="10" y1="265" x2="710" y2="265" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      <rect x="44" y="52" width="632" height="14" rx="7" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
      {/* the full exterior wrap tints the whole coach */}
      <rect x="24" y="64" width="672" height="178" rx="12" fill={wrap ? PURPLE : PAPER} stroke={wrap ? PURPLE : LINE} strokeWidth="2" className={T} />
      <g clipPath="url(#pl-train-body)">
        <path d="M24 214C200 150 420 250 696 150V242H24Z" fill={WAVE} opacity={wrap ? 0.95 : 0} className={T} />
        {/* below-window band, between the doors */}
        {[
          [24, 68],
          [176, 142],
          [402, 142],
          [628, 68],
        ].map(([x, w]) => (
          <rect key={x} x={x} y="162" width={w} height="60" {...z("band")} strokeWidth="1.2" opacity={wrap ? 0 : 1} />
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
              <rect x={x + 7} y="92" width="29" height="19" rx="2" {...z("screens", true)} strokeWidth="1.2" />
              <rect x={x + 48} y="92" width="29" height="19" rx="2" {...z("screens", true)} strokeWidth="1.2" />
            </>
          )}
          {i === 2 && (
            <>
              <rect x={x + 9} y="126" width="24" height="33" rx="2" {...z("panels", true)} strokeWidth="1.2" />
              <rect x={x + 51} y="126" width="24" height="33" rx="2" {...z("panels", true)} strokeWidth="1.2" />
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

/** An MSRTC bus stand: the front with its signboard, buses in the bays, and an LED hoarding outside. */
function BusStandScene({ active }: { active: string }) {
  const z = zone(active);
  return (
    <>
      <line x1="10" y1="277" x2="710" y2="277" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      <rect x="36" y="62" width="524" height="215" fill={PAPER} stroke={LINE} strokeWidth="1.5" />
      <rect x="18" y="50" width="560" height="14" rx="3" fill="var(--pl-roof, #e4e2e8)" />
      {/* the signboard over the entrance */}
      <rect x="50" y="72" width="496" height="38" rx="3" {...z("front")} strokeWidth="1.2" />
      <path d="M50 110V97C180 76 330 118 546 82V110Z" fill={WAVE} opacity={active === "front" ? 0.95 : 0.4} className={T} />
      {/* buses in the outer bays, seats in the middle */}
      {[132, 464].map((x) => (
        <g key={x}>
          <rect x={x - 44} y="172" width="88" height="94" rx="11" fill="#c4323a" fillOpacity="0.55" stroke={LINE} strokeWidth="1.5" />
          <rect x={x - 36} y="188" width="72" height="38" rx="5" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
          <text x={x} y="184" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="1" fill="#fff">
            MSRTC
          </text>
          <circle cx={x - 31} cy="246" r="5" fill={GOLD} />
          <circle cx={x + 31} cy="246" r="5" fill={GOLD} />
          <rect x={x - 38} y="266" width="16" height="11" rx="3" fill={INK} />
          <rect x={x + 22} y="266" width="16" height="11" rx="3" fill={INK} />
        </g>
      ))}
      <rect x="246" y="251" width="104" height="7" rx="3.5" fill={LINE} />
      <path d="M256 258v19M340 258v19" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      <Person x={274} y={214} />
      <Person x={322} y={214} />
      {/* columns with boards at eye level */}
      {[50, 208, 376, 534].map((x) => (
        <rect key={x} x={x} y="110" width="12" height="167" fill={GLASS} stroke={LINE} strokeWidth="1.2" />
      ))}
      {[214, 382].map((x) => (
        <rect key={x} x={x - 16} y="166" width="32" height="72" rx="3" {...z("pillars")} strokeWidth="1.2" />
      ))}
      {/* boards that hang over the platforms */}
      {[132, 298, 464].map((x) => (
        <g key={x}>
          <path d={`M${x - 38} 110v10M${x + 38} 110v10`} stroke={LINE} strokeWidth="1.5" />
          <rect x={x - 54} y="120" width="108" height="32" rx="3" {...z("platforms")} strokeWidth="1.2" />
        </g>
      ))}
      {/* LED hoarding on a pole */}
      <rect x="640" y="176" width="9" height="101" fill={LINE} />
      <rect x="586" y="92" width="118" height="86" rx="5" fill={INK} />
      <rect x="593" y="99" width="104" height="72" rx="2" {...z("led", true)} strokeWidth="0" />
      <Person x={612} y={240} />
      <Person x={680} y={240} />
    </>
  );
}

/** A railway ticket hall, with a screen above every counter. */
function TicketHallScene({ active }: { active: string }) {
  const z = zone(active);
  return (
    <>
      <line x1="10" y1="277" x2="710" y2="277" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      <rect x="36" y="42" width="648" height="235" fill={PAPER} stroke={LINE} strokeWidth="1.5" />
      <rect x="16" y="30" width="688" height="14" rx="3" fill="var(--pl-roof, #e4e2e8)" />
      <rect x="36" y="214" width="648" height="63" fill="var(--pl-counter, #f9f8fa)" stroke={LINE} strokeWidth="1.5" />
      {[60, 214, 368, 522].map((x, i) => (
        <g key={x}>
          <path d={`M${x + 38} 44v14M${x + 100} 44v14`} stroke={LINE} strokeWidth="1.5" />
          <rect x={x + 13} y="58" width="112" height="68" rx="5" fill={INK} />
          <rect x={x + 18} y="63" width="102" height="58" rx="2" {...z("counters", true)} strokeWidth="0" />
          <text x={x + 69} y="146" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1" fill={LINE}>
            COUNTER {i + 1}
          </text>
          <rect x={x + 13} y="154" width="112" height="60" rx="4" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
          <path d={`M${x + 54} 214v-9a15 15 0 0 1 30 0v9z`} fill={INK} />
        </g>
      ))}
      <Person x={108} y={240} />
      <Person x={150} y={240} />
      <Person x={282} y={240} />
      <Person x={420} y={240} />
      <Person x={462} y={240} />
      <Person x={592} y={240} />
    </>
  );
}

/** A station of Nagpur Metro, cut open: the platform is above, the concourse with the gates below. */
function MetroScene({ active }: { active: string }) {
  const z = zone(active);
  return (
    <>
      <line x1="10" y1="285" x2="710" y2="285" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      <path d="M24 42Q360 4 696 42v9Q360 14 24 51Z" fill="var(--pl-roof, #e4e2e8)" />
      <path d="M44 46v239M676 46v239" stroke={LINE} strokeWidth="6" />
      {/* the platform */}
      {[112, 220, 328].map((x) => (
        <g key={x}>
          <path d={`M${x - 28} 128v20M${x + 28} 128v20`} stroke={LINE} strokeWidth="2.5" />
          <rect x={x - 41} y="66" width="82" height="62" rx="4" {...z("platform")} strokeWidth="1.5" />
        </g>
      ))}
      <Person x={166} y={112} />
      <Person x={274} y={112} />
      <path d="M673 62H436c-22 0-38 18-44 48l-5 28h286Z" fill={GLASS} stroke={LINE} strokeWidth="2" />
      <path d="M434 72c-13 3-23 16-28 36h36V72Z" fill={INK} />
      {[508, 604].map((x) => (
        <g key={x}>
          <rect x={x} y="72" width="36" height="66" rx="3" fill={PAPER} stroke={LINE} strokeWidth="1.5" />
          <path d={`M${x + 18} 72v66`} stroke={LINE} strokeWidth="1.5" />
        </g>
      ))}
      {[456, 554].map((x) => (
        <rect key={x} x={x} y="76" width="40" height="30" rx="4" fill={INK} />
      ))}
      <rect x="386" y="118" width="287" height="7" fill={PURPLE} opacity="0.5" />
      <rect x="24" y="148" width="672" height="13" rx="2" fill="var(--pl-roof, #e4e2e8)" />
      {/* the concourse */}
      <path d={`M66 285${Array.from({ length: 9 }, () => "v-13.7h14").join("")}`} fill="none" stroke={LINE} strokeWidth="2.5" strokeLinejoin="round" />
      {[266, 372, 618].map((x) => (
        <rect key={x} x={x - 43} y="180" width="86" height="54" rx="4" {...z("concourse")} strokeWidth="1.5" />
      ))}
      {[446, 478, 510, 542].map((x) => (
        <g key={x}>
          <rect x={x} y="248" width="13" height="37" rx="3" fill={GLASS} stroke={LINE} strokeWidth="1.5" />
          {x < 542 && <path d={`M${x + 14} 262h17`} stroke={GOLD} strokeWidth="3" />}
        </g>
      ))}
      <Person x={232} y={248} />
      <Person x={318} y={248} />
      <Person x={408} y={248} />
      <Person x={596} y={248} />
      <Person x={640} y={248} />
    </>
  );
}

/* ------------------------------------------------------------------ Content */

/** `id` is the part of the drawing that lights up. */
type Spot = { id: string; title: string; where?: string; text: string; formatId: string; x: number; y: number; leader?: [number, number, number, number] };
type View = { id: "bus" | "train" | "station"; label: string; caption: string; icon: IconName; draw: (active: string) => ReactNode; spots: Spot[] };
/** One kind of media. `label` is only for more than one network together; a single network goes by its own name. */
export type Guide = { id: string; label?: string; networks: readonly NetworkId[]; views: View[] };

export const GUIDES: readonly Guide[] = [
  {
    id: "msrtc",
    networks: ["msrtc"],
    views: [
      {
        id: "station",
        label: "At the bus stand",
        caption: "An MSRTC bus stand",
        icon: "building",
        draw: (a) => <BusStandScene active={a} />,
        spots: [
          {
            id: "front",
            title: "Entrance boards",
            text: "Large boards across the front of the bus stand, in view of passengers and of the road outside.",
            formatId: "msrtc-bus-stand-branding",
            x: 298,
            y: 91,
          },
          {
            id: "platforms",
            title: "Platform boards",
            text: "Boards over the platforms, close to the destination signs that every passenger looks for.",
            formatId: "msrtc-bus-stand-branding",
            x: 132,
            y: 136,
          },
          {
            id: "pillars",
            title: "Pillar boards",
            text: "Upright boards on the pillars, at eye level beside the people who are waiting.",
            formatId: "msrtc-bus-stand-branding",
            x: 382,
            y: 202,
          },
          {
            id: "led",
            title: "Digital LED hoardings",
            text: "Big-screen digital displays running 10-second spots.",
            formatId: "msrtc-digital-led",
            x: 645,
            y: 135,
          },
        ],
      },
      {
        id: "bus",
        label: "On the bus",
        caption: "An MSRTC bus",
        icon: "bus",
        draw: (a) => <BusScene active={a} name="MSRTC" handlesOnly />,
        spots: [
          {
            id: "handles",
            title: "Grab handles",
            text: "In the passenger's hand for the whole ride: 12 handles on every bus.",
            formatId: "msrtc-grab-handles",
            x: 372,
            y: 44,
            leader: [372, 58, 372, 117],
          },
        ],
      },
    ],
  },
  {
    id: "railway",
    label: "Railway",
    networks: ["central-railway", "western-railway"],
    views: [
      {
        id: "train",
        label: "On the train",
        caption: "A Central or Western Railway local",
        icon: "train",
        draw: (a) => <TrainScene active={a} />,
        spots: [
          {
            id: "band",
            title: "Below-window wrap",
            where: "Central · Western Railway",
            text: "Exterior branding along non-AC locals: 20 trains across the two lines.",
            formatId: "wr-non-ac-wrap",
            x: 247,
            y: 192,
          },
          {
            id: "wrap",
            title: "Full exterior wrap",
            where: "Central Railway · AC local",
            text: "The complete exterior of an AC local, on a corridor of about 121 km.",
            formatId: "cr-ac-local",
            x: 140,
            y: 30,
            leader: [140, 44, 140, 64],
          },
          {
            id: "screens",
            title: "Digital screens",
            where: "Western Railway",
            text: "27-inch screens inside non-AC locals: 960 in all, playing 10-second spots.",
            formatId: "wr-in-train-screens",
            x: 360,
            y: 30,
            leader: [360, 44, 360, 91],
          },
          {
            id: "panels",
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
        label: "At the station",
        caption: "The ticket counters of a Western Railway station",
        icon: "building",
        draw: (a) => <TicketHallScene active={a} />,
        spots: [
          {
            id: "counters",
            title: "Ticket-counter displays",
            where: "Western Railway",
            text: "32-inch screens above ticket counters in 77 stations, Mumbai to Surat.",
            formatId: "wr-station-displays",
            x: 283,
            y: 92,
          },
        ],
      },
    ],
  },
  {
    id: "nmmt",
    networks: ["nmmt"],
    views: [
      {
        id: "bus",
        label: "On the bus",
        caption: "An N.M.M.T. bus",
        icon: "bus",
        draw: (a) => <BusScene active={a} name="N.M.M.T." />,
        spots: [
          {
            id: "wrap",
            title: "Exterior full wrap",
            text: "The whole bus body becomes your canvas, seen by everyone on the road.",
            formatId: "nmmt-exterior-wrap",
            x: 422,
            y: 206,
          },
          {
            id: "tops",
            title: "Window-top panels",
            text: "Panels above the windows, at eye level for standing passengers.",
            formatId: "nmmt-interior",
            x: 566,
            y: 44,
            leader: [566, 58, 566, 83],
          },
          {
            id: "handles",
            title: "Grab handles",
            text: "In the passenger's hand for the whole ride.",
            formatId: "nmmt-interior",
            x: 372,
            y: 44,
            leader: [372, 58, 372, 117],
          },
          {
            id: "seats",
            title: "Seat backs",
            text: "Directly in front of seated passengers, for as long as they sit.",
            formatId: "nmmt-interior",
            x: 230,
            y: 44,
            leader: [230, 58, 230, 140],
          },
        ],
      },
    ],
  },
  {
    id: "nagpur-metro",
    networks: ["nagpur-metro"],
    views: [
      {
        id: "station",
        label: "At the station",
        caption: "A Nagpur Metro station: platform above, concourse below",
        icon: "building",
        draw: (a) => <MetroScene active={a} />,
        spots: [
          {
            id: "platform",
            title: "Platform boards",
            text: "Backlit 8 × 6 ft boards on the platforms, where passengers wait for every train.",
            formatId: "nagpur-platform-boards",
            x: 220,
            y: 97,
          },
          {
            id: "concourse",
            title: "Concourse boards",
            text: "Backlit 8 × 5 ft boards in concourses, staircases and entry and exit areas.",
            formatId: "nagpur-concourse-boards",
            x: 372,
            y: 207,
          },
        ],
      },
    ],
  },
];
