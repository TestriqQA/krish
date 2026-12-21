import { useId } from "react";
import { cx } from "@/lib/site";

/* Drawn scenes for "Life at Krish", used until Krish's own photographs arrive. They are illustrations on purpose:
   nobody can mistake them for pictures of a real event. Each is 800 × 600; `crop` shows a part of it. */

const NIGHT = "#1b0c2b";
const DEEP = "#2e1645";
const PURPLE = "#57297a";
const MID = "#8658ae";
const LILAC = "#c5addc";
const PALE = "#efe8f6";
const GOLD = "#ffc905";
const AMBER = "#edb500";

const SKIN = ["#d9a074", "#b97a4c", "#8f5a36", "#e6b98f"];

type Figure = { x: number; y: number; size?: number; shirt: string; skin?: number; long?: boolean; arms?: "up" | "wave" | "down"; back?: boolean };

/** A simple person from the waist up. (x, y) is the point between the shoulders. */
function Person({ x, y, size = 1, shirt, skin = 0, long, arms = "down", back }: Figure) {
  const tone = SKIN[skin % SKIN.length];
  const arm = { stroke: shirt, strokeWidth: 17, strokeLinecap: "round" as const, fill: "none" };
  const hand = (cx: number, cy: number) => <circle cx={cx} cy={cy} r="9" fill={tone} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {long && <path d="M-24 -44C-28 -8 -26 8 -20 16H20C26 8 28 -8 24 -44Z" fill={NIGHT} />}
      {arms === "up" && (
        <>
          <path d="M-32 22L-52 -34M32 22L52 -34" {...arm} />
          {hand(-54, -44)}
          {hand(54, -44)}
        </>
      )}
      {arms === "wave" && (
        <>
          <path d="M32 22L54 -30M-34 24L-44 78" {...arm} />
          {hand(56, -40)}
        </>
      )}
      {arms === "down" && <path d="M-35 26L-42 86M35 26L42 86" {...arm} />}
      <path d="M-42 120V30C-42 10 -26 2 0 2S42 10 42 30V120Z" fill={shirt} />
      <rect x="-9" y="-16" width="18" height="24" rx="8" fill={tone} />
      <circle cy="-38" r="25" fill={back ? NIGHT : tone} />
      {!back && <path d="M-26 -38C-28 -70 28 -72 26 -38C18 -52 4 -54 -4 -52C-14 -50 -22 -46 -26 -38Z" fill={NIGHT} />}
    </g>
  );
}

function Scene({ glow, dots, children }: { glow: string; dots: string; children: React.ReactNode }) {
  return (
    <>
      <defs>
        <radialGradient id={glow} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor="#6d3a97" />
          <stop offset="0.55" stopColor="#3b1b57" />
          <stop offset="1" stopColor={NIGHT} />
        </radialGradient>
        <pattern id={dots} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.6" fill="#fff" opacity="0.07" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill={`url(#${glow})`} />
      <rect width="800" height="600" fill={`url(#${dots})`} />
      {children}
    </>
  );
}

function CorporateEvents() {
  return (
    <>
      {/* stage lights */}
      <path d="M150 0L40 430H330Z" fill={GOLD} opacity="0.09" />
      <path d="M650 0L470 430H760Z" fill={GOLD} opacity="0.09" />
      {[150, 400, 650].map((x) => (
        <path key={x} d={`M${x - 20} 0h40l-7 26h-26z`} fill={LILAC} />
      ))}
      {/* screen */}
      <rect x="205" y="70" width="390" height="222" rx="16" fill={NIGHT} />
      <rect x="217" y="82" width="366" height="198" rx="9" fill={PURPLE} />
      <path d="M217 240C300 180 360 262 440 214S560 150 583 160V271a9 9 0 0 1-9 9H226a9 9 0 0 1-9-9Z" fill={GOLD} />
      <circle cx="292" cy="142" r="30" fill={PALE} opacity="0.92" />
      <rect x="342" y="122" width="150" height="13" rx="6.5" fill={PALE} />
      <rect x="342" y="147" width="104" height="13" rx="6.5" fill={LILAC} />
      {/* stage */}
      <Person x={262} y={318} shirt={PALE} skin={1} arms="wave" />
      <path d="M120 410H680L730 462H70Z" fill={MID} />
      <path d="M70 462H730V486H70Z" fill={PURPLE} />
      <path d="M222 352h82l-9 62h-64z" fill={AMBER} />
      <rect x="214" y="344" width="98" height="14" rx="5" fill={GOLD} />
      {/* audience, seen from behind */}
      {[90, 200, 310, 420, 530, 640, 745].map((x, i) => (
        <Person key={x} x={x} y={528} size={0.92} shirt={[MID, GOLD, LILAC, PURPLE, PALE, MID, AMBER][i]} back long={i % 3 === 1} />
      ))}
    </>
  );
}

function Celebrations() {
  const lantern = (x: number, y: number, s: number, c: string, c2: string) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -140V-42" stroke={LILAC} strokeWidth="2.5" />
      <path d="M0 -42L44 0L0 42L-44 0Z" fill={c} />
      <path d="M0 -42L18 0L0 42L-18 0Z" fill={c2} />
      <path d="M-20 34L-26 78M0 42V92M20 34L26 78" stroke={c} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
  const lamp = (x: number, y: number, s = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy="-20" r="26" fill={GOLD} opacity="0.22" />
      <path d="M0 -40C13 -22 9 -8 0 -8S-13 -22 0 -40Z" fill={GOLD} />
      <path d="M-26 -8H26C24 10 12 16 0 16S-24 10 -26 -8Z" fill={AMBER} />
    </g>
  );
  return (
    <>
      <path d="M0 40Q200 120 400 50T800 40" stroke={LILAC} strokeWidth="2.5" fill="none" />
      {[40, 110, 180, 250, 320, 480, 550, 620, 690, 760].map((x, i) => (
        <circle key={x} cx={x} cy={[56, 77, 86, 84, 70, 38, 31, 28, 30, 36][i]} r="8" fill={i % 2 ? GOLD : PALE} />
      ))}
      {lantern(130, 180, 1, GOLD, "#ffe685")}
      {lantern(400, 130, 1.15, MID, LILAC)}
      {lantern(670, 180, 1, GOLD, "#ffe685")}
      {/* confetti */}
      {[
        [230, 170],
        [300, 230],
        [520, 200],
        [570, 260],
        [60, 300],
        [745, 300],
        [470, 270],
        [205, 270],
      ].map(([x, y], i) => (
        <rect key={x} x={x} y={y} width="11" height="11" rx="2.5" fill={[GOLD, PALE, LILAC][i % 3]} transform={`rotate(${i * 27} ${x} ${y})`} />
      ))}
      <Person x={180} y={400} size={1.2} shirt={PALE} skin={0} long arms="up" />
      <Person x={325} y={384} size={1.24} shirt={GOLD} skin={2} arms="wave" />
      <Person x={478} y={388} size={1.24} shirt={LILAC} skin={1} long arms="up" />
      <Person x={626} y={398} size={1.2} shirt={MID} skin={3} arms="up" />
      {/* table with lamps */}
      <path d="M0 505H800V600H0Z" fill={DEEP} />
      <path d="M0 505H800V519H0Z" fill={GOLD} />
      {[70, 180, 290].map((x) => lamp(x, 566, 1.05))}
      {[510, 620, 730].map((x) => lamp(x, 566, 1.05))}
      <g transform="translate(400 600)">
        {[0, 30, 60, 90, 120, 150, 180].map((a) => (
          <ellipse key={a} cx="-46" cy="0" rx="26" ry="11" fill={a % 60 ? PALE : GOLD} transform={`rotate(${a})`} />
        ))}
        <circle r="24" fill={MID} />
        <circle r="11" fill={GOLD} />
      </g>
    </>
  );
}

function EmployeeEngagement() {
  const bubble = (x: number, y: number, c: string, inner: React.ReactNode, left = false) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-56" y="-38" width="112" height="72" rx="24" fill={c} />
      <path d={left ? "M-26 28L-34 56L-2 32Z" : "M26 28L34 56L2 32Z"} fill={c} />
      {inner}
    </g>
  );
  return (
    <>
      {/* window */}
      <rect x="292" y="52" width="216" height="150" rx="16" fill={NIGHT} />
      <rect x="304" y="64" width="192" height="126" rx="9" fill={PURPLE} />
      <path d="M304 190V150H336V120H366V158H392V100H428V146H452V126H480V160H496V190Z" fill={MID} />
      <circle cx="466" cy="92" r="13" fill={GOLD} />
      {bubble(104, 262, PALE, <path d="M0 20C-30 0 -24 -20 -10 -20C-3 -20 0 -14 0 -11C0 -14 3 -20 10 -20C24 -20 30 0 0 20Z" fill={MID} />, false)}
      {bubble(628, 142, GOLD, <path d="M0 -24L7 -8L24 -6L11 5L15 22L0 13L-15 22L-11 5L-24 -6L-7 -8Z" fill={NIGHT} />, true)}
      <Person x={210} y={318} size={1.2} shirt={GOLD} skin={1} arms="wave" />
      <Person x={340} y={292} size={1.12} shirt={PALE} skin={0} long />
      <Person x={468} y={292} size={1.12} shirt={MID} skin={2} />
      <Person x={596} y={318} size={1.2} shirt={LILAC} skin={3} long arms="up" />
      {/* table with a game */}
      <ellipse cx="400" cy="492" rx="330" ry="104" fill={NIGHT} opacity="0.55" />
      <ellipse cx="400" cy="470" rx="330" ry="104" fill={PALE} />
      <ellipse cx="400" cy="462" rx="330" ry="102" fill="#fff" />
      {[
        [300, 440, GOLD],
        [352, 440, MID],
        [404, 440, LILAC],
        [326, 474, PURPLE],
        [378, 474, GOLD],
        [430, 474, MID],
      ].map(([x, y, c]) => (
        <path key={`${x}${y}`} d={`M${x} ${y}h44l-8 28h-44z`} fill={c as string} />
      ))}
      <g transform="translate(560 436)">
        <path d="M-24 -34H24V-12C24 8 12 16 0 16S-24 8 -24 -12Z" fill={GOLD} />
        <path d="M-24 -26C-44 -28 -42 0 -21 0M24 -26C44 -28 42 0 21 0" stroke={AMBER} strokeWidth="6" fill="none" />
        <path d="M-5 14H5V28H18V37H-18V28H-5Z" fill={AMBER} />
      </g>
      {[180, 232].map((x, i) => (
        <g key={x} transform={`translate(${x} ${462 + i * 24})`}>
          <path d="M-15 -20H15L11 16H-11Z" fill={i ? GOLD : MID} />
          <ellipse cy="-20" rx="15" ry="5" fill={DEEP} />
        </g>
      ))}
    </>
  );
}

function TeamBuilding() {
  const tree = (x: number, y: number, s: number) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-14" width="10" height="26" fill={NIGHT} />
      <path d="M0 -112L38 -46H-38ZM0 -76L46 -10H-46Z" fill={MID} />
    </g>
  );
  const hiker = (x: number, y: number, shirt: string, skin: number, bag: string, up = false) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path d="M-9 50L-20 104M9 50L22 98" stroke={NIGHT} strokeWidth="14" strokeLinecap="round" />
      <rect x="-37" y="-2" width="26" height="46" rx="10" fill={bag} />
      <rect x="-20" y="-8" width="40" height="66" rx="18" fill={shirt} />
      <path d={up ? "M14 8L38 -38" : "M12 10L38 34"} stroke={shirt} strokeWidth="12" strokeLinecap="round" />
      {!up && <path d="M40 6V104" stroke={LILAC} strokeWidth="5" strokeLinecap="round" />}
      <circle cy="-28" r="18" fill={SKIN[skin]} />
      <path d="M-20 -30C-20 -54 20 -54 20 -30Z" fill={NIGHT} />
    </g>
  );
  return (
    <>
      <circle cx="560" cy="170" r="128" fill={GOLD} opacity="0.16" />
      <circle cx="560" cy="170" r="84" fill={GOLD} />
      {[
        [130, 110, 1],
        [300, 70, 0.7],
        [715, 90, 0.75],
      ].map(([x, y, s]) => (
        <path
          key={x}
          d="M-62 18C-62 -4 -36 -8 -30 -10C-24 -36 20 -36 26 -12C50 -16 62 0 60 18Z"
          fill={PALE}
          opacity="0.85"
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
      <path d="M0 400L150 250L270 350L420 200L600 380L700 300L800 380V600H0Z" fill={PURPLE} />
      <path d="M420 200L372 248L402 262L426 244L452 266L474 252Z" fill={PALE} />
      <path d="M0 470C160 400 260 470 420 420S700 330 800 360V600H0Z" fill={DEEP} />
      {tree(70, 470, 0.95)}
      {tree(150, 452, 0.7)}
      {tree(352, 446, 0.6)}
      <path d="M0 570C200 560 360 520 500 470S700 398 800 396V600H0Z" fill="#6d3a97" />
      <path d="M0 586C210 574 370 534 512 484S704 412 800 410" stroke={GOLD} strokeWidth="4" strokeDasharray="4 13" strokeLinecap="round" fill="none" />
      {hiker(245, 442, GOLD, 1, MID)}
      {hiker(385, 402, PALE, 2, GOLD)}
      {hiker(520, 354, LILAC, 0, PURPLE)}
      {hiker(662, 302, GOLD, 3, MID, true)}
      <path d="M738 396V232" stroke={PALE} strokeWidth="7" strokeLinecap="round" />
      <path d="M738 236C762 220 778 250 800 236V286C778 300 762 270 738 286Z" fill={GOLD} />
    </>
  );
}

const SCENES: Record<string, () => React.ReactNode> = {
  "corporate-events": CorporateEvents,
  celebrations: Celebrations,
  "employee-engagement": EmployeeEngagement,
  "team-building": TeamBuilding,
};

/** Parts of a scene that also work as pictures of their own, for the smaller frames on an event page. */
export const LIFE_CROPS: Record<string, readonly string[]> = {
  "corporate-events": ["190 60 420 315", "120 380 360 220", "150 230 260 195", "420 390 340 210"],
  celebrations: ["60 200 300 225", "370 210 320 240", "20 480 220 120", "280 40 240 180"],
  "employee-engagement": ["80 90 320 240", "285 215 260 195", "500 90 280 210", "270 40 260 195"],
  "team-building": ["560 180 240 210", "150 340 330 245", "0 40 420 315", "430 60 280 210"],
};

/** `label` describes the picture to screen readers; leave it out where the text beside it says enough. */
export function LifeArt({ slug, crop = "0 0 800 600", label, className }: { slug: string; crop?: string; label?: string; className?: string }) {
  const id = useId();
  const Drawing = SCENES[slug];
  if (!Drawing) return null;
  return (
    <svg
      viewBox={crop}
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx("block size-full", className)}
    >
      <Scene glow={`${id}-glow`} dots={`${id}-dots`}>
        <Drawing />
      </Scene>
    </svg>
  );
}
