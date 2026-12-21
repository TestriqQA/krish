import type { AvatarLook } from "@/content/site";

/* Drawn portraits for the sample profiles. They show how a card looks with a face in it, and nobody can take them
   for a photograph of a real colleague or client. */

const SKIN = [
  ["#e2ad82", "#c98f63"],
  ["#c98a5b", "#ab6f43"],
  ["#a56d43", "#86542f"],
  ["#eec3a0", "#d6a179"],
] as const;
const HAIR = ["#1d1320", "#33202a", "#5c5662"] as const;
const BACK = ["#6d3a97", "#ffc905", "#c5addc", "#432060"] as const;
const CLOTH = {
  navy: ["#2b2350", "#1d1739"],
  plum: ["#57297a", "#3f1c5b"],
  gold: ["#edb500", "#c99700"],
  white: ["#f4eefa", "#d9cbe8"],
  grey: ["#5a5563", "#403a4a"],
} as const;

export function Avatar({ look, label, className }: { look: AvatarLook; label: string; className?: string }) {
  const [skin, shade] = SKIN[look.skin];
  const hair = HAIR[look.grey ? 2 : look.skin % 2];
  const [cloth, fold] = CLOTH[look.colour];
  const long = look.hair === "long";
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label} className={className}>
      <rect width="200" height="200" fill={BACK[look.back]} />
      <circle cx="100" cy="96" r="78" fill="#fff" opacity="0.1" />

      {/* behind the head */}
      {long && <path d="M56 82C50 28 150 28 144 82C146 116 152 140 158 158H42C48 140 54 116 56 82Z" fill={hair} />}
      {look.hair === "bun" && <circle cx="100" cy="30" r="17" fill={hair} />}

      {/* shoulders and clothes */}
      <path d="M16 206C18 168 44 154 80 148H120C156 154 182 168 184 206Z" fill={cloth} />
      <path d="M84 116H116V148C116 166 84 166 84 148Z" fill={shade} />
      {look.wear === "suit" && (
        <>
          <path d="M80 147L100 184L120 147L126 206H74Z" fill="#fff" />
          <path d="M95 166H105L109 206H91Z" fill={look.colour === "gold" ? "#57297a" : "#ffc905"} />
          <path d="M80 145L62 158L88 206H98L78 150ZM120 145L138 158L112 206H102L122 150Z" fill={fold} />
        </>
      )}
      {look.wear === "blazer" && (
        <>
          <path d="M80 147C86 176 114 176 120 147L128 206H72Z" fill={look.colour === "white" ? "#8658ae" : "#efe8f6"} />
          <path d="M80 145L60 157L84 206H94L76 152ZM120 145L140 157L116 206H106L124 152Z" fill={fold} />
        </>
      )}
      {look.wear === "shirt" && (
        <>
          <path d="M82 145L100 164L88 178L70 152ZM118 145L100 164L112 178L130 152Z" fill={fold} />
          <path d="M100 166V206" stroke={fold} strokeWidth="2.5" />
        </>
      )}
      {look.wear === "kurta" && (
        <>
          <path d="M80 146C88 160 112 160 120 146L124 152C114 170 86 170 76 152Z" fill={fold} />
          <path d="M100 166V206" stroke={fold} strokeWidth="7" />
          {[178, 192].map((y) => (
            <circle key={y} cx="100" cy={y} r="2" fill="#ffc905" />
          ))}
        </>
      )}

      {/* head */}
      <circle cx="63" cy="90" r="8" fill={shade} />
      <circle cx="137" cy="90" r="8" fill={shade} />
      <path d="M64 78C64 44 136 44 136 78V94C136 118 118 134 100 134S64 118 64 94Z" fill={skin} />
      {look.beard && (
        <path d="M64 92C66 126 84 138 100 138S134 126 136 92C132 104 124 108 116 106C108 102 92 102 84 106C76 108 68 104 64 92Z" fill={hair} opacity="0.94" />
      )}

      {/* face */}
      <path d="M78 79Q86 74 93 78M107 78Q114 74 122 79" stroke={hair} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <circle cx="86" cy="89" r="3.6" fill="#1d1320" />
      <circle cx="114" cy="89" r="3.6" fill="#1d1320" />
      <path d="M100 91Q95 102 101 103" stroke={shade} strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M88 113Q100 124 112 113Z" fill="#fff" stroke={look.beard ? skin : shade} strokeWidth="2.4" strokeLinejoin="round" />
      {look.glasses && (
        <g fill="none" stroke="#1d1320" strokeWidth="2.8">
          <rect x="74" y="80" width="23" height="18" rx="7" />
          <rect x="103" y="80" width="23" height="18" rx="7" />
          <path d="M97 87H103" />
        </g>
      )}

      {/* hair in front */}
      {look.hair === "short" && <path d="M62 82C54 34 146 32 138 82C134 70 128 62 116 62C98 64 84 60 74 62C68 66 64 74 62 82Z" fill={hair} />}
      {look.hair === "side" && <path d="M61 84C52 30 152 26 139 84C138 70 132 62 124 58C106 70 84 68 72 64C66 68 63 76 61 84Z" fill={hair} />}
      {look.hair === "curly" && (
        <g fill={hair}>
          {[
            [66, 66, 13],
            [76, 50, 15],
            [94, 42, 16],
            [113, 44, 16],
            [128, 55, 14],
            [135, 69, 11],
          ].map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} />
          ))}
          <path d="M68 64C80 54 120 54 132 64L124 50H78Z" />
        </g>
      )}
      {(long || look.hair === "bun") && <path d="M61 86C54 32 146 32 139 86C136 72 126 62 104 54C92 66 70 70 61 86Z" fill={hair} />}
    </svg>
  );
}
