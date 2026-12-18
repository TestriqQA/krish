"use client";

import { usePathname } from "next/navigation";
import { navFor } from "@/content/site";
import { pageHref, subPages, type ConceptId, type SubPage } from "@/lib/site";

/** Which page of a concept is on screen: "" for the homepage, otherwise the inner page (a single case study counts as "case-studies"). */
export function useCurrentPage(): SubPage | "" {
  const segments = (usePathname() ?? "").split("/").filter(Boolean);
  return subPages.find((p) => segments.includes(p)) ?? "";
}

/** A concept's navigation with resolved links and the active item marked. */
export function useNav(id: ConceptId) {
  const current = useCurrentPage();
  const items = navFor(id).map((item) => ({
    label: item.label,
    href: item.page ? pageHref(id, item.page) : pageHref(id, "", item.hash),
    active: !!item.page && item.page === current,
  }));
  return { current, items, home: pageHref(id, "", "top") };
}
