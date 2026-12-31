"use client";

import { usePathname } from "next/navigation";
import { navItems, type NavLink } from "@/content/site";
import { pageHref, subPages, type SubPage } from "@/lib/site";

/** Which page is on screen: "" for the homepage, otherwise the inner page (a single case study counts as "case-studies"). */
export function useCurrentPage(): SubPage | "" {
  const segments = (usePathname() ?? "").split("/").filter(Boolean);
  return subPages.find((p) => segments.includes(p)) ?? "";
}

/** The menu with resolved links and the active item marked. */
export function useNav() {
  const path = usePathname();
  const current = useCurrentPage();
  const resolve = ({ label, page }: NavLink) => ({ label, href: pageHref(page), active: page ? page === current : path === "/" });
  const items = navItems.map((item) => {
    if (!("items" in item)) return resolve(item);
    const links = item.items.map(resolve);
    return { label: item.label, links, active: links.some((link) => link.active) };
  });
  return { current, items, home: pageHref() };
}
