"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formats, liveFormats, networkById, networks, networksFor, type MediaFormat } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton, useQuote } from "@/components/shared/Quote";
import { networkIcon } from "./networkIcon";
import { followPointer } from "./people";
import { SectionHead } from "./sections";

export function Networks() {
  return (
    <section id="network" className="overflow-x-clip">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Our media network"
          title={
            <>
              Multiple networks. <span className="text-gold-400">One partner.</span>
            </>
          }
        >
          State buses, Mumbai&rsquo;s local trains, city buses and Nagpur&rsquo;s metro, all booked through one team. Choose a network to see what it offers.
        </SectionHead>
        <div className="mt-12 lg:mt-14">
          <Panels />
        </div>
        <div id="formats" className="pt-20 lg:pt-24">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h3 className="display text-h3 text-white">
              Media <span className="text-gold-400">catalogue</span>
            </h3>
            <p className="text-copy text-white/70">Sizes, quantities and minimum booking for every format.</p>
          </div>
          <Catalogue />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Panels */

/**
 * The five networks as a row of tall panels. The one under the pointer opens wide with its story; the others
 * wait as slim panels with an icon and a name. On phones and tablets they are simple cards.
 */
export function Panels() {
  const [active, setActive] = useState(0);
  const toFormats = "label inline-flex items-center gap-2.5 text-white transition-colors hover:text-gold-400";

  return (
    <>
      <div className="hidden h-[36rem] gap-3 lg:flex">
        {networks.map((n, i) => {
          const on = i === active;
          return (
            <div
              key={n.id}
              onMouseEnter={() => setActive(i)}
              className={cx(
                "group relative min-w-0 overflow-hidden rounded-3xl bg-brand-900 transition-[flex-grow] duration-700 ease-out-expo motion-reduce:transition-none",
                on ? "flex-[7_1_0%]" : "flex-[1.15_1_0%]",
              )}
            >
              <Img
                name={n.image}
                alt={n.imageAlt}
                className={cx(
                  "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700",
                  on ? "scale-100 opacity-100" : "scale-110 opacity-40 group-hover:opacity-60",
                )}
              />
              <div
                className={cx(
                  "absolute inset-0 transition-opacity duration-700",
                  on ? "bg-gradient-to-t from-night from-35% via-night/85 via-68% to-night/5" : "bg-gradient-to-t from-night via-night/60 to-night/40",
                )}
              />

              {/* closed: an icon and the name */}
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`c2-panel-${n.id}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={on ? -1 : 0}
                className={cx(
                  "absolute inset-0 flex flex-col items-center justify-end gap-4 rounded-3xl px-2 pb-8 text-center text-white transition-opacity duration-300 [outline-offset:-5px]",
                  on ? "pointer-events-none opacity-0" : "opacity-100",
                )}
              >
                <span className="grid size-16 place-items-center rounded-full border border-gold-400/70 bg-night/60 text-gold-400 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-brand-950">
                  <Icon name={networkIcon(n)} size={28} stroke={1.6} />
                </span>
                <span className="flex min-h-[2.5em] items-start text-copy font-semibold leading-tight">{n.name}</span>
              </button>

              {/* open: the story */}
              <div
                id={`c2-panel-${n.id}`}
                inert={!on}
                className={cx(
                  "absolute inset-0 flex flex-col justify-end p-9 transition-opacity xl:p-10",
                  on ? "opacity-100 delay-200 duration-500" : "opacity-0 duration-150",
                )}
              >
                <div className="w-[40rem] max-w-full">
                  <p className="label flex items-center gap-3 text-gold-400">
                    <Icon name={networkIcon(n)} size={20} stroke={1.8} />
                    {n.mode} · {n.region}
                  </p>
                  <h3 className="display mt-4 text-h2 text-white">{n.name}</h3>
                  <p className="mt-4 text-copy leading-relaxed text-white/85">{n.blurb}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-x-6 border-t border-white/20 pt-5">
                    {n.facts.map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-note text-white/70">{label}</dt>
                        <dd className="mt-1 text-copy font-semibold leading-snug text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <QuoteButton
                      preset={{ networks: [n.id] }}
                      className="label inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-6 py-4 text-brand-950 transition-colors hover:bg-gold-300"
                    >
                      Enquire now <Icon name="arrow-right" size={16} stroke={2.2} />
                    </QuoteButton>
                    <a href={pageHref("media-catalogue", n.id)} className={toFormats}>
                      See its formats <Icon name="arrow-right" size={16} stroke={2.2} className="text-gold-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {networks.map((n) => (
          <li key={n.id} className="flex flex-col overflow-clip rounded-3xl border border-white/12 bg-card">
            <div className="relative">
              <Img name={n.image} alt={n.imageAlt} className="aspect-[16/10] w-full object-cover" />
              <span className="absolute bottom-0 left-6 grid size-14 translate-y-1/2 place-items-center rounded-full bg-gold-400 text-brand-950">
                <Icon name={networkIcon(n)} size={25} stroke={1.7} />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 pt-11">
              <h3 className="display text-title text-white">{n.name}</h3>
              <p className="mt-2 text-note font-medium text-gold-400">
                {n.scale[0]} {n.scale[1]}
              </p>
              <p className="mb-6 mt-3 text-copy leading-relaxed text-white/75">{n.blurb}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                <QuoteButton preset={{ networks: [n.id] }} className="label inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-3.5 text-brand-950">
                  Enquire
                </QuoteButton>
                <a href={pageHref("media-catalogue", n.id)} className={toFormats}>
                  See its formats
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ------------------------------------------------------------------ Media catalogue */

const FIRST = 6;

/**
 * Every format as a card with its picture and facts. Prices never appear here; each card leads to an enquiry.
 * On the homepage the names above it filter the cards. On the catalogue's own pages every name is a link to its page:
 * `entry` is the network of this one ("" for all), and `onPick` goes to another.
 */
export function Catalogue({ entry, onPick }: { entry?: string; onPick?: (network: string) => void }) {
  const own = onPick !== undefined;
  const [picked, setPicked] = useState("");
  const chosen = networksFor(entry ?? picked);
  const [all, setAll] = useState(own);
  const list = chosen.length === 0 ? formats : formats.filter((f) => chosen.some((n) => n.id === f.network));
  const cut = chosen.length === 0 && !all;
  const shown = cut ? liveFormats.slice(0, FIRST) : list;

  // on a phone the names are a strip that scrolls sideways: bring the chosen one into it
  const names = useRef<HTMLDivElement>(null);
  const first = chosen[0]?.id;
  useEffect(() => {
    const strip = names.current;
    const name = strip?.querySelector<HTMLElement>("[aria-pressed=true], [aria-current]");
    if (strip && name) strip.scrollTo({ left: name.offsetLeft - strip.offsetLeft - 20 });
  }, [first]);

  // the heading of another network can be higher: keep the names where they were on the screen
  const place = useRef<number>(undefined);
  useLayoutEffect(() => {
    if (place.current === undefined || !names.current) return;
    window.scrollBy({ top: names.current.getBoundingClientRect().top - place.current, behavior: "instant" });
    place.current = undefined;
  }, [entry]);

  return (
    <>
      <div ref={names} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Choose a network">
        {[{ id: "", name: "All networks", mode: null }, ...networks].map((n) => {
          const on = n.id ? chosen.some((c) => c.id === n.id) : chosen.length === 0;
          const look = cx(
            "flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-3 text-note font-semibold transition-colors",
            on ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
          );
          const name = (
            <>
              {n.mode && <Icon name={networkIcon(n)} size={17} />}
              {n.name}
            </>
          );
          return onPick ? (
            <a
              key={n.id}
              href={pageHref("media-catalogue", n.id)}
              aria-current={on ? "page" : undefined}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                if (n.id === entry) return;
                place.current = names.current?.getBoundingClientRect().top;
                onPick(n.id);
              }}
              className={look}
            >
              {name}
            </a>
          ) : (
            <button key={n.id} type="button" aria-pressed={on} onClick={() => setPicked(n.id)} className={look}>
              {name}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {shown.length} formats shown
      </p>
      <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((f) => (
          <FormatCard key={f.id} format={f} Name={own ? "h2" : "h4"} />
        ))}
      </ul>

      {cut && (
        <div className="mt-9 text-center">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="label inline-flex items-center gap-2.5 rounded-full border border-white/30 px-7 py-4 text-white transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            Show all {formats.length} formats <Icon name="chevron-down" size={17} stroke={2.2} />
          </button>
        </div>
      )}
    </>
  );
}

function FormatCard({ format: f, Name }: { format: MediaFormat; Name: "h2" | "h4" }) {
  const { open } = useQuote();
  const network = networkById(f.network);
  const live = f.status === "available";
  return (
    <li>
      <div onPointerMove={followPointer} className="person-card person-lift group flex h-full flex-col rounded-3xl p-3">
        <div className="relative overflow-hidden rounded-[calc(var(--radius-3xl)-0.4rem)] bg-brand-900">
          <Img
            name={f.image}
            alt={f.imageAlt}
            className={cx(
              "aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105",
              !live && "opacity-55 saturate-50",
            )}
          />
          <span
            className={cx(
              "absolute left-3 top-3 rounded-full px-3 py-1 text-note font-semibold",
              live ? "bg-gold-400 text-brand-950" : "bg-night/85 text-white",
            )}
          >
            {live ? "Available" : "Coming soon"}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <p className="flex items-center gap-2 text-note font-medium text-gold-400">
            <Icon name={networkIcon(network)} size={17} />
            {network.name} · {f.kind}
          </p>
          <Name className="mt-2 text-title-s font-semibold leading-tight text-white">{f.name}</Name>
          <p className="mt-2.5 text-copy leading-relaxed text-white/70">{f.summary}</p>

          {f.specs.length > 0 && (
            <dl className="mt-5 border-t border-white/12">
              {f.specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-x-3 border-b border-white/12 py-2.5 text-note">
                  <dt className="text-white/60">{label}</dt>
                  <dd className="font-semibold leading-snug text-white">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <button
            type="button"
            onClick={() => open(live ? { formatIds: [f.id] } : { networks: [f.network] })}
            aria-label={live ? `Enquire about ${f.name}, ${network.name}` : `Register interest in ${f.name}, ${network.name}`}
            className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-copy font-semibold text-white transition-colors hover:text-gold-400"
          >
            {live ? "Enquire" : "Register interest"}
            <Icon name="arrow-right" size={17} stroke={2.2} className="text-gold-400 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </li>
  );
}
