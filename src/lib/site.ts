/** Prefix for static files when the site is hosted in a sub-folder (see next.config.ts). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL of a file in /public that respects the base path. Files from the CMS already have a full address. */
export const asset = (path: string) => (path.startsWith("https://") ? path : `${BASE_PATH}${path}`);

/** Tiny class-name joiner. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export type ConceptId = 1 | 2 | 3;
/** Every concept has about, team and contact. Careers and case studies exist in Concept 2 only, the client's chosen design. */
export type SubPage = "about" | "team" | "contact" | "careers" | "case-studies";
export const subPages: readonly SubPage[] = ["about", "team", "contact", "careers", "case-studies"];

export const concepts = [
  { id: 1, slug: "concept-1", name: "Prestige" },
  { id: 2, slug: "concept-2", name: "Momentum" },
  { id: 3, slug: "concept-3", name: "Navigator" },
] as const;

/**
 * Link to a page of one concept.
 *   pageHref(1)                   → /concept-1/
 *   pageHref(1, "about")          → /concept-1/about/
 *   pageHref(1, "", "formats")    → /concept-1/#formats   (a plain jump when already on that page)
 */
export const pageHref = (id: ConceptId, page: SubPage | "" = "", hash = "") => asset(`/concept-${id}/${page ? `${page}/` : ""}${hash ? `#${hash}` : ""}`);
