"use client";

import { company, whatsappLink } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "./Icon";
import { useQuote } from "./Quote";

/** WhatsApp in the lower right corner, from tablets upwards. Phones have it in the bar below. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      // WhatsApp's own green, so that people know the button at once
      className="fixed bottom-6 right-6 z-30 hidden size-15 place-items-center rounded-full bg-[#1daa61] text-white shadow-[0_12px_32px_-8px_rgb(0_0_0/0.55)] ring-2 ring-white/90 transition-[scale,background-color] duration-200 ease-out hover:bg-[#178f51] motion-safe:hover:scale-110 md:grid"
    >
      <Icon name="whatsapp" size={32} />
    </a>
  );
}

/**
 * Phone-only action bar pinned to the bottom of the screen: quote, WhatsApp and call are
 * always one thumb-tap away. Colours come from the theme's CSS variables.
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
