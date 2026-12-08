"use client";

import { useEffect, useState } from "react";
import { company, whatsappLink } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { useNav } from "@/components/shared/useNav";
import { QuoteButton, useQuote } from "@/components/shared/Quote";
import { usePlanner } from "./Planner";
import { btnPrimary } from "./ui";

export function Header() {
  const { items, home } = useNav(3);
  const [open, setOpen] = useState(false);
  const { plan } = usePlanner();
  const quote = useQuote();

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
    <header className="sticky top-0 z-40 border-b border-ink-200/80 bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <a href={home} className="shrink-0" aria-label={`${company.brand} — home`}>
          <Logo className="h-11 w-auto lg:h-[3.25rem]" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cx(
                "rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors hover:bg-ink-100 hover:text-ink-950",
                item.active ? "bg-brand-50 text-brand-700" : "text-ink-700",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              if (plan.length) return quote.open({ formatIds: plan });
              // empty plan: go to the catalogue (on this page if it is here, otherwise on the homepage)
              const catalogue = document.getElementById("formats");
              if (catalogue) catalogue.scrollIntoView();
              else window.location.href = pageHref(3, "", "formats");
            }}
            className="relative hidden items-center gap-2 rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-[0.9rem] font-semibold text-ink-900 transition-colors hover:border-brand-300 sm:inline-flex"
            aria-label={`Your media plan: ${plan.length} ${plan.length === 1 ? "format" : "formats"}`}
          >
            <Icon name="list" size={17} className="text-brand-600" />
            Media plan
            <span
              className={cx(
                "grid min-w-6 place-items-center rounded-full px-1.5 py-0.5 font-mono text-[0.72rem] font-semibold tabular-nums transition-colors",
                plan.length ? "bg-gold-400 text-brand-950" : "bg-ink-100 text-ink-500",
              )}
            >
              {plan.length}
            </span>
          </button>
          <QuoteButton className={cx(btnPrimary, "hidden px-4 py-2.5 text-[0.9rem] sm:inline-flex")}>Get a quote</QuoteButton>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl text-ink-900 lg:hidden"
            aria-expanded={open}
            aria-controls="c3-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={26} stroke={1.7} />
          </button>
        </div>
      </div>

      <div
        id="c3-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink-200 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex flex-col py-4">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cx(
                "flex items-center justify-between border-b border-ink-100 py-4 text-[1.25rem] font-semibold tracking-[-0.02em]",
                item.active ? "text-brand-700" : "text-ink-950",
              )}
            >
              {item.label}
              <Icon name="arrow-right" size={18} className="text-ink-400" />
            </a>
          ))}
          <div className="mt-6 grid gap-3">
            <QuoteButton className={cx(btnPrimary, "py-4 text-base")}>Get a quote</QuoteButton>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-5 py-4 text-base font-semibold text-ink-900"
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
