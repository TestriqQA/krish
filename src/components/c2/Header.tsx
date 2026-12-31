"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { company, whatsappLink } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { useNav } from "@/components/shared/useNav";
import { QuoteButton } from "@/components/shared/Quote";

// Under the pointer a name grows a little; the others stay where they are.
// Seven items: tighter between 1024 and 1280 px so the bar stays on one line.
const barItem =
  "label whitespace-nowrap tracking-[0.06em]! transition-[color,scale] duration-200 ease-out motion-safe:hover:scale-112 hover:text-brand-600 max-xl:text-[0.75rem]! max-xl:tracking-[0.03em]!";

const activeItem = "underline decoration-gold-400 decoration-[3px] underline-offset-8";

/** An entry of the bar that opens a list of links: with the pointer over it, or with a tap or the keyboard. */
function Dropdown({ label, links, active }: { label: string; links: readonly { label: string; href: string; active: boolean }[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (box.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={box}
      className="relative flex h-20 items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="c2-media"
        // the pointer has opened the list already, so a mouse click must not close it again
        onClick={(e) => setOpen((v) => (e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse" || !v)}
        className={cx(barItem, "flex items-center gap-1.5 rounded-md py-2", open || active ? "text-brand-600" : "text-ink-800")}
      >
        <span className={active ? activeItem : undefined}>{label}</span>
        <Icon name="chevron-down" size={15} stroke={2.4} className={cx("transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div id="c2-media" hidden={!open} className="absolute left-1/2 top-[calc(100%-0.75rem)] -translate-x-1/2 pt-4">
        <ul className="min-w-60 rounded-2xl bg-white p-2 shadow-[0_24px_60px_-16px_color-mix(in_srgb,var(--color-night)_75%,transparent)] ring-1 ring-brand-950/10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cx(
                  "group block whitespace-nowrap rounded-xl px-4 py-3 text-copy font-semibold transition-colors hover:bg-brand-600/10 hover:text-brand-600",
                  link.active ? "text-brand-600" : "text-ink-900",
                )}
              >
                <span className="block origin-left transition-[scale] duration-200 ease-out motion-safe:group-hover:scale-106">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const { items, home } = useNav();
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

  /** On the homepage the logo and "Home" lead back to the top, without loading the page again. */
  function backToTop(e: MouseEvent) {
    if (window.location.pathname !== home || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    window.history.replaceState(null, "", home);
    window.scrollTo({ top: 0 });
  }

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-5" style={{ "--focus": "var(--color-brand-600)" } as CSSProperties}>
      {/* The whole bar is white, so the logo stands on it in its own colours instead of in a box of its own. */}
      <div
        className={cx(
          "pointer-events-auto rounded-2xl bg-white transition-shadow duration-300 lg:rounded-3xl",
          scrolled || open ? "shadow-[0_14px_40px_-12px_color-mix(in_srgb,var(--color-night)_70%,transparent)]" : "shadow-none",
        )}
      >
        <div className="mx-auto flex h-[4.25rem] w-full max-w-[calc(var(--page)+3.5rem)] items-center justify-between gap-6 px-4 sm:px-7 lg:h-20">
          <a href={home} onClick={backToTop} aria-label={`${company.brand} — home`} className="shrink-0 rounded-md">
            <Logo className="h-11 w-auto lg:h-14" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {items.map((item) =>
              "links" in item ? (
                <Dropdown key={item.label} label={item.label} links={item.links} active={item.active} />
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={item.href === home ? backToTop : undefined}
                  aria-current={item.active ? "page" : undefined}
                  className={cx(barItem, item.active ? `text-brand-600 ${activeItem}` : "text-ink-800")}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-5">
            <a
              href={company.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-copy font-semibold tabular-nums text-ink-900 hover:text-brand-600 min-[1400px]:flex"
            >
              <Icon name="phone" size={16} className="text-brand-600" />
              {company.phoneDisplay}
            </a>
            <QuoteButton className="label rounded-full hidden whitespace-nowrap bg-brand-600 px-5 py-3.5 text-white transition-colors hover:bg-brand-700 sm:inline-flex">
              Get a quote
            </QuoteButton>
            <button
              type="button"
              className="grid size-11 place-items-center text-brand-800 lg:hidden"
              aria-expanded={open}
              aria-controls="c2-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} size={28} stroke={1.8} />
            </button>
          </div>
        </div>
      </div>

      <div
        id="c2-menu"
        hidden={!open}
        className="pointer-events-auto fixed inset-0 -z-10 overflow-y-auto bg-night pt-24 lg:hidden"
        style={{ "--focus": "var(--color-gold-400)" } as CSSProperties}
      >
        {/* Below md the contact bar floats over the bottom of the screen, so the menu leaves room for it. */}
        <nav aria-label="Mobile" className="wrap flex flex-col pb-10 pt-2 max-md:pb-28">
          {items.map((item, i) => {
            const row = "flex items-baseline gap-3 py-3.5";
            const name = (
              <>
                <span className="label w-6 shrink-0 text-gold-400">0{i + 1}</span>
                <span className="display text-lead">{item.label}</span>
              </>
            );
            return "links" in item ? (
              <div key={item.label} className="border-b border-white/10 pb-3 text-white">
                <p className={row}>{name}</p>
                <ul aria-label={item.label} className="ml-9 border-l border-white/15">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={link.active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cx("block py-2.5 pl-4 text-copy font-medium hover:text-gold-400", link.active ? "text-gold-400" : "text-white/80")}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={(e) => {
                  setOpen(false);
                  if (item.href === home) backToTop(e);
                }}
                className={cx(row, "border-b border-white/10", item.active ? "text-gold-400" : "text-white")}
              >
                {name}
              </a>
            );
          })}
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
