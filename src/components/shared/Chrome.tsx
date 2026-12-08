"use client";

import { useSyncExternalStore } from "react";
import { company, whatsappLink } from "@/content/site";
import { asset, concepts, cx } from "@/lib/site";
import { Icon } from "./Icon";
import { useQuote } from "./Quote";

/** Lets keyboard users jump past the header straight to the page content. Visible only when focused. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lg"
    >
      Skip to content
    </a>
  );
}

const noop = () => () => {};

/**
 * Slim presentation strip above each concept: shows which concept is on screen and lets the
 * client jump between the three. It is not part of the design itself and would not ship.
 */
export function ConceptBar({ current }: { current: 1 | 2 | 3 }) {
  // Hidden when the concept is shown inside a preview frame on the overview page.
  const embedded = useSyncExternalStore(
    noop,
    () => window.self !== window.top,
    () => false,
  );
  if (embedded) return null;
  return (
    <div className="relative z-50 bg-ink-950 text-[0.78rem] text-ink-300">
      <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
        <a href={asset("/")} className="flex items-center gap-2 whitespace-nowrap font-medium text-ink-200 hover:text-white">
          <span aria-hidden="true">←</span>
          <span className="hidden sm:inline">All design concepts</span>
          <span className="sm:hidden">All concepts</span>
        </a>
        <nav aria-label="Design concepts" className="flex items-center gap-1">
          {concepts.map((c) => {
            const on = c.id === current;
            return (
              <a
                key={c.id}
                href={asset(`/${c.slug}/`)}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "rounded-full px-2.5 py-1 font-medium transition-colors",
                  on ? "bg-gold-400 text-ink-950" : "text-ink-300 hover:bg-white/10 hover:text-white",
                )}
              >
                <span className="tabular-nums">{c.id}</span>
                <span className="hidden sm:inline"> · {c.name}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

/**
 * Phone-only action bar pinned to the bottom of the screen: quote, WhatsApp and call are
 * always one thumb-tap away. Colours come from the concept's CSS variables.
 */
export function MobileActionBar() {
  const { open } = useQuote();
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold tracking-wide";
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-(--line) bg-(--bar-bg) pb-[env(safe-area-inset-bottom)] text-(--fg) backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Quick contact"
    >
      <button type="button" onClick={() => open()} className={cx(item, "bg-(--accent) text-(--accent-fg)")}>
        <Icon name="file" size={19} />
        Get a quote
      </button>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}>
        <Icon name="whatsapp" size={19} />
        WhatsApp
      </a>
      <a href={company.phoneHref} className={cx(item, "border-l border-(--line)")}>
        <Icon name="phone" size={19} />
        Call
      </a>
    </div>
  );
}
