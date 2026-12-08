/** Prefix for static files when the site is hosted in a sub-folder (see next.config.ts). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL of a file in /public that respects the base path. */
export const asset = (path: string) => `${BASE_PATH}${path}`;

/** Tiny class-name joiner. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export const concepts = [
  {
    id: 1,
    slug: "concept-1",
    name: "Prestige",
    idea: "Calm, editorial and corporate",
    mood: ["Light", "Editorial", "Understated"],
  },
  {
    id: 2,
    slug: "concept-2",
    name: "Momentum",
    idea: "Bold, dark and high-impact",
    mood: ["Dark", "Cinematic", "Confident"],
  },
  {
    id: 3,
    slug: "concept-3",
    name: "Navigator",
    idea: "An interactive media planner",
    mood: ["Functional", "Data-led", "Interactive"],
  },
] as const;
