/** Prefix for static files when the site is hosted in a sub-folder (see next.config.ts). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL of a file in /public that respects the base path. Files from the CMS already have a full address. */
export const asset = (path: string) => (path.startsWith("https://") ? path : `${BASE_PATH}${path}`);

/** Tiny class-name joiner. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** The pages in the menu. Case studies and "Life at Krish" also have a page for each entry (see stories.tsx). */
export const subPages = [
  "media-network",
  "media-catalogue",
  "placement-guide",
  "coverage-map",
  "case-studies",
  "about",
  "team",
  "careers",
  "contact",
  "faq",
] as const;
export type SubPage = (typeof subPages)[number];

/**
 * Link to a page of the website. Addresses never have a # in them: for a link to a part of a page there is SectionLink.
 *   pageHref()                             → /
 *   pageHref("about")                      → /about/
 *   pageHref("media-catalogue", "msrtc")   → /media-catalogue/msrtc/
 */
export const pageHref = (page: SubPage | "" = "", entry = "") => asset(`/${page && `${page}/`}${entry && `${entry}/`}`);
