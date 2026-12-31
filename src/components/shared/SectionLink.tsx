"use client";

import { useEffect, type ComponentProps, type MouseEvent } from "react";
import { targetHref } from "@/content/site";
import { pageHref, type SubPage } from "@/lib/site";

/** Remembers the section while the next page loads. */
const KEY = "krish-section";

/** Brings a part of the page into view, for the keyboard and screen readers too. The address stays as it is. */
function goTo(id: string, behavior?: ScrollBehavior) {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior });
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

const opensElsewhere = (e: MouseEvent) => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;

/** A link to a part of a page, without a # in the address. In a new tab, or without JavaScript, it opens the page itself. */
export function SectionLink({ page, section, onClick, ...rest }: { page: SubPage; section: string } & Omit<ComponentProps<"a">, "href">) {
  const href = pageHref(page);
  return (
    <a
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (opensElsewhere(e)) return;
        if (window.location.pathname === href) {
          e.preventDefault();
          requestAnimationFrame(() => goTo(section)); // after the changes that onClick made
          return;
        }
        try {
          sessionStorage.setItem(KEY, section);
        } catch {
          // storage is switched off: the link opens the top of the page
        }
      }}
    />
  );
}

/** Lets keyboard users jump past the header straight to the page content. Visible only when focused. */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(e) => {
        e.preventDefault();
        goTo("main");
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lg"
    >
      Skip to content
    </a>
  );
}

/** Keeps the address clean: old addresses with a # lead to the page that took their place, and a SectionLink ends at its section. */
export function CleanAddress() {
  useEffect(() => {
    const { hash, pathname, search } = window.location;
    if (hash) {
      const moved = pathname === pageHref() && targetHref(hash.slice(1));
      if (moved) {
        window.location.replace(moved);
        return;
      }
      window.history.replaceState(null, "", pathname + search);
    }
    try {
      const section = sessionStorage.getItem(KEY);
      if (!section) return;
      sessionStorage.removeItem(KEY);
      goTo(section, "instant");
    } catch {
      // storage is switched off
    }
  }, []);
  return null;
}
