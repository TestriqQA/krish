"use client";

import { usePathname } from "next/navigation";
import { navItems } from "@/content/site";
import { pageHref, subPages, type SubPage } from "@/lib/site";

/** Which page is on screen: "" for the homepage, otherwise the inner page (a single case study counts as "case-studies"). */
export function useCurrentPage(): SubPage | "" {
  const segments = (usePathname() ?? "").split("/").filter(Boolean);
  return subPages.find((p) => segments.includes(p)) ?? "";
}

/** The menu with resolved links and the active item marked. */
export function useNav() {
  const current = useCurrentPage();
  const items = navItems.map((item) => ({
    label: item.label,
    href: item.page ? pageHref(item.page) : pageHref("", item.hash),
    active: !!item.page && item.page === current,
  }));
  return { current, items, home: pageHref("", "top") };
}
