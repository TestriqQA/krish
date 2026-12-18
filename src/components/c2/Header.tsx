"use client";

import { useEffect, useState } from "react";
import { company, whatsappLink } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { useNav } from "@/components/shared/useNav";
import { QuoteButton } from "@/components/shared/Quote";

export function Header() {
  const { items, home } = useNav(2);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        "sticky top-0 z-40 transition-[background-color,box-shadow] duration-300",
        scrolled || open ? "bg-night/92 shadow-[0_1px_0_rgb(255_255_255/0.1)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        {/* The logo keeps its original colours, so on dark it always sits on a white plate. */}
        <a href={home} aria-label={`${company.brand} — home`} className="rounded-xl shrink-0 bg-white px-3.5 py-2">
          <Logo className="h-9 w-auto lg:h-11" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cx(
                // seven items: tighter between 1024 and 1280 px so the bar stays on one line
                "label whitespace-nowrap tracking-[0.06em]! transition-colors hover:text-gold-400 max-xl:text-[0.75rem]! max-xl:tracking-[0.03em]!",
                item.active ? "text-gold-400" : "text-white/80",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap text-copy font-semibold tabular-nums text-white hover:text-gold-400 min-[1400px]:flex"
          >
            <Icon name="phone" size={16} className="text-gold-400" />
            {company.phoneDisplay}
          </a>
          <QuoteButton className="label rounded-full hidden whitespace-nowrap bg-gold-400 px-5 py-3.5 text-brand-950 transition-colors hover:bg-gold-300 sm:inline-flex">
            Get a quote
          </QuoteButton>
          <button
            type="button"
            className="grid size-11 place-items-center text-white lg:hidden"
            aria-expanded={open}
            aria-controls="c2-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={28} stroke={1.8} />
          </button>
        </div>
      </div>

      <div id="c2-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-night lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col pb-10 pt-4">
          {items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cx("flex items-baseline gap-4 border-b border-white/10 py-4", item.active ? "text-gold-400" : "text-white")}
            >
              <span className="label text-gold-400">0{i + 1}</span>
              <span className="display text-title">{item.label}</span>
            </a>
          ))}
          <div className="mt-8 grid gap-3">
            <QuoteButton className="label rounded-full bg-gold-400 px-5 py-4 text-brand-950">Get a quote</QuoteButton>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="label flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-4 text-white"
            >
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </a>
          </div>
          <p className="mt-8 text-note text-white/60">
            {company.phoneDisplay}
            <br />
            {company.email}
          </p>
        </nav>
      </div>
    </header>
  );
}
