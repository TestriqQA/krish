"use client";

import { useState } from "react";
import { networks } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";

/**
 * The five networks as a row of tall panels. The active one opens wide to show its story;
 * the rest stay as slim spines you can hover or tap. On phones it becomes a simple stack.
 */
export function Panels() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* desktop: expanding panels */}
      <div className="hidden h-[36rem] gap-2.5 lg:flex" role="tablist" aria-label="Media networks" aria-orientation="horizontal">
        {networks.map((n, i) => {
          const on = i === active;
          return (
            <div
              key={n.id}
              className={cx(
                "group relative min-w-0 overflow-hidden bg-brand-900 transition-[flex-grow] duration-700 ease-out-expo",
                on ? "flex-[7_1_0%]" : "flex-[1_1_0%] cursor-pointer",
              )}
              onMouseEnter={() => setActive(i)}
            >
              <Img
                name={n.gallery[0][0]}
                alt=""
                className={cx(
                  "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700",
                  on ? "scale-100 opacity-100" : "scale-110 opacity-35 group-hover:opacity-55",
                )}
              />
              <div
                className={cx(
                  "absolute inset-0 transition-opacity duration-700",
                  on ? "bg-gradient-to-t from-night from-30% via-night/80 via-60% to-night/10" : "bg-night/45",
                )}
              />

              {/* spine (collapsed state) */}
              <button
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`c2-panel-${n.id}`}
                id={`c2-tab-${n.id}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cx(
                  "absolute inset-0 flex flex-col items-center justify-between py-7 text-white transition-opacity duration-300",
                  on ? "pointer-events-none opacity-0" : "opacity-100",
                )}
                tabIndex={on ? -1 : 0}
              >
                <span className="label text-gold-400">0{i + 1}</span>
                <span className="display whitespace-nowrap text-[1.45rem] [writing-mode:vertical-rl] rotate-180">{n.name}</span>
                <Icon name="plus" size={20} stroke={2} className="text-white/70" />
              </button>

              {/* open state */}
              <div
                id={`c2-panel-${n.id}`}
                role="tabpanel"
                aria-labelledby={`c2-tab-${n.id}`}
                className={cx(
                  "absolute inset-0 flex flex-col justify-end p-9 transition-opacity",
                  on ? "opacity-100 delay-200 duration-500" : "pointer-events-none opacity-0 duration-150",
                )}
                aria-hidden={!on}
              >
                <div className="w-[min(100%,38rem)]">
                  <p className="label flex items-center gap-3 text-gold-400">
                    <span className="tabular-nums">0{i + 1}</span>
                    <span className="h-px w-8 bg-gold-400/60" />
                    {n.mode} · {n.region}
                  </p>
                  <h3 className="display mt-4 text-[clamp(2.4rem,4vw,3.6rem)] text-white">{n.name}</h3>
                  <p className="mt-4 text-[1.05rem] leading-relaxed text-white/80">{n.blurb}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-x-6 border-t border-white/20 pt-5">
                    {n.facts.map(([label, value]) => (
                      <div key={label}>
                        <dt className="label text-[0.64rem] text-white/60">{label}</dt>
                        <dd className="mt-1.5 text-[0.92rem] font-semibold leading-snug text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <QuoteButton
                    preset={{ networks: [n.id] }}
                    className="cut label mt-7 inline-flex items-center gap-2.5 bg-gold-400 px-5 py-3.5 text-brand-950 transition-colors [--cut:10px] [--focus-inner:var(--color-brand-950)] hover:bg-gold-300"
                  >
                    Enquire about {n.name} <Icon name="arrow-right" size={16} stroke={2.2} />
                  </QuoteButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* phone / tablet: stacked cards */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {networks.map((n, i) => (
          <li key={n.id} className="relative overflow-hidden bg-brand-900">
            <Img name={n.gallery[0][0]} alt={n.gallery[0][1]} className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <p className="label flex items-center gap-3 text-gold-400">
                <span className="tabular-nums">0{i + 1}</span>
                <span className="h-px w-6 bg-gold-400/60" />
                {n.mode} · {n.region}
              </p>
              <h3 className="display mt-3 text-[2rem] text-white">{n.name}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-white/75">{n.blurb}</p>
              <QuoteButton preset={{ networks: [n.id] }} className="label mt-5 inline-flex items-center gap-2 text-gold-400">
                Enquire <Icon name="arrow-right" size={15} stroke={2.2} />
              </QuoteButton>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
