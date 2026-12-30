/** Prefix for static files when the site is hosted in a sub-folder (see next.config.ts). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL of a file in /public that respects the base path. Files from the CMS already have a full address. */
export const asset = (path: string) => (path.startsWith("https://") ? path : `${BASE_PATH}${path}`);

/** Tiny class-name joiner. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** The pages in the menu. Case studies and "Life at Krish" also have a page for each entry (see stories.tsx). */
export type SubPage = "about" | "team" | "contact" | "careers" | "case-studies";
export const subPages: readonly SubPage[] = ["about", "team", "contact", "careers", "case-studies"];

/**
 * Link to a page of the website.
 *   pageHref()                → /
 *   pageHref("about")         → /about/
 *   pageHref("", "formats")   → /#formats   (a plain jump when already on that page)
 */
export const pageHref = (page: SubPage | "" = "", hash = "") => asset(`/${page ? `${page}/` : ""}${hash ? `#${hash}` : ""}`);
