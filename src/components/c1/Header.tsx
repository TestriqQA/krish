"use client";

import { useEffect, useState } from "react";
import { company, whatsappLink } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { useNav } from "@/components/shared/useNav";
import { QuoteButton } from "@/components/shared/Quote";

export function Header() {
  const { items, home } = useNav(1);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cx(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open ? "border-ink-200 bg-paper/95 backdrop-blur-md" : "border-transparent bg-paper",
      )}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <a href={home} className="shrink-0" aria-label={`${company.brand} — home`}>
          <Logo className="h-11 w-auto lg:h-14" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cx(
                "group relative py-2 text-[0.93rem] font-medium transition-colors hover:text-brand-700",
                item.active ? "text-brand-700" : "text-ink-700",
              )}
            >
              {item.label}
              <span
                className={cx(
                  "absolute inset-x-0 -bottom-px h-px origin-left bg-gold-500 transition-transform duration-300 ease-out-expo group-hover:scale-x-100",
                  item.active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <a href={company.phoneHref} className="hidden items-center gap-2 text-[0.93rem] font-semibold text-ink-900 hover:text-brand-700 xl:flex">
            <Icon name="phone" size={16} className="text-brand-600" />
            {company.phoneDisplay}
          </a>
          <QuoteButton className="hidden rounded-[4px] bg-brand-600 px-5 py-3 text-[0.9rem] font-semibold text-white transition-colors hover:bg-brand-700 sm:inline-flex">
            Get a quote
          </QuoteButton>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[4px] text-ink-900 lg:hidden"
            aria-expanded={open}
            aria-controls="c1-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={26} stroke={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="c1-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink-200 bg-paper lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cx(
                "flex items-baseline gap-4 border-b border-ink-200 py-4 font-display text-[1.9rem] leading-none",
                item.active ? "text-brand-700" : "text-ink-950",
              )}
            >
              <span className="font-sans text-xs font-semibold tabular-nums text-gold-800">0{i + 1}</span>
              {item.label}
            </a>
          ))}
          <div className="mt-8 grid gap-3">
            <QuoteButton className="rounded-[4px] bg-brand-600 px-5 py-4 text-base font-semibold text-white">Get a quote</QuoteButton>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-[4px] border border-ink-300 px-5 py-4 text-base font-semibold text-ink-900"
            >
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </a>
          </div>
          <p className="mt-8 text-sm text-ink-600">
            {company.phoneDisplay}
            <br />
            {company.email}
          </p>
        </nav>
      </div>
    </header>
  );
}
