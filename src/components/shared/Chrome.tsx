"use client";

import { company, whatsappLink } from "@/content/site";
import { cx } from "@/lib/site";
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

/**
 * Phone-only action bar pinned to the bottom of the screen: quote, WhatsApp and call are
 * always one thumb-tap away. Colours come from the concept's CSS variables.
 */
export function MobileActionBar() {
  const { open } = useQuote();
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold tracking-wide";
  return (
    <div
      className="action-bar fixed inset-x-0 bottom-0 z-40 flex border-t border-(--line) bg-(--bar-bg) pb-[env(safe-area-inset-bottom)] text-(--fg) backdrop-blur-md md:hidden"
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
