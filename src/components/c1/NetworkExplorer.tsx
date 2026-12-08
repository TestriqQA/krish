"use client";

import { useState } from "react";
import { formatsFor, networks, type Network } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;

function Panel({ network }: { network: Network }) {
  const list = formatsFor(network.id);
  return (
    <div>
      <div className="grid h-56 grid-cols-3 grid-rows-2 gap-2.5 sm:h-72 lg:h-[21rem]">
        {network.gallery.map(([image, alt], i) => (
          <div key={image} className={cx("overflow-hidden rounded-[4px] bg-ink-100", i === 0 && "col-span-2 row-span-2")}>
            <Img name={image} alt={alt} className="size-full object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
        <Icon name={MODE_ICON[network.mode]} size={16} className="text-brand-600" />
        {network.mode}
        <span className="h-3 w-px bg-ink-300" />
        {network.region}
      </div>
      <h3 className="mt-3 font-display text-[1.9rem] leading-[1.1] text-ink-950 sm:text-[2.3rem]">{network.headline}</h3>
      <p className="mt-3 max-w-[58ch] text-[1.02rem] leading-relaxed text-ink-700">{network.blurb}</p>

      <dl className="mt-7 grid gap-x-8 border-t border-ink-200 sm:grid-cols-3">
        {network.facts.map(([label, value]) => (
          <div key={label} className="border-b border-ink-200 py-4 sm:border-b-0">
            <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-ink-500">{label}</dt>
            <dd className="mt-1.5 text-[0.95rem] font-medium leading-snug text-ink-900">{value}</dd>
          </div>
        ))}
      </dl>

      <ul className="border-t border-ink-200">
        {list.map((f) => (
          <li key={f.id} className="flex items-center justify-between gap-4 border-b border-ink-200 py-3.5">
            <span className={cx("text-[0.98rem] font-medium", f.status === "available" ? "text-ink-900" : "text-ink-500")}>{f.name}</span>
            <span
              className={cx(
                "shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em]",
                f.status === "available" ? "bg-brand-50 text-brand-700" : "bg-gold-100 text-gold-800",
              )}
            >
              {f.status === "available" ? f.kind : "Coming soon"}
            </span>
          </li>
        ))}
      </ul>

      <QuoteButton
        preset={{ networks: [network.id] }}
        className="group mt-7 inline-flex items-center gap-2.5 text-[0.98rem] font-semibold text-brand-700 hover:text-brand-900"
      >
        <span className="border-b border-gold-500 pb-0.5">Request a quote for {network.name} media</span>
        <Icon name="arrow-right" size={18} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
      </QuoteButton>
    </div>
  );
}

/**
 * The media network as an index: pick a network on the left, read about it on the right.
 * On phones it collapses into an accordion with the same content.
 */
export function NetworkExplorer() {
  const [activeId, setActiveId] = useState(networks[0].id);
  const active = networks.find((n) => n.id === activeId)!;

  return (
    <div className="grid gap-x-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <ul className="border-b border-ink-200" role="tablist" aria-label="Media networks" aria-orientation="vertical">
          {networks.map((n, i) => {
            const on = n.id === activeId;
            return (
              <li key={n.id} role="presentation" className="border-t border-ink-200">
                <button
                  type="button"
                  role="tab"
                  id={`c1-tab-${n.id}`}
                  aria-selected={on}
                  aria-controls={`c1-panel-${n.id}`}
                  onClick={() => setActiveId(n.id)}
                  className="group relative flex w-full items-baseline gap-5 py-6 text-left lg:py-7"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute -left-5 top-0 h-full w-[3px] origin-top bg-gold-400 transition-transform duration-500 ease-out-expo max-lg:hidden",
                      on ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <span className={cx("w-6 text-[0.78rem] font-semibold tabular-nums", on ? "text-gold-800" : "text-ink-500")}>0{i + 1}</span>
                  <span
                    className={cx(
                      "flex-1 font-display text-[2rem] leading-none transition-colors duration-300 sm:text-[2.5rem]",
                      on ? "text-brand-700" : "text-ink-950 group-hover:text-brand-600",
                    )}
                  >
                    {n.name}
                  </span>
                  <span className="hidden text-[0.82rem] text-ink-500 sm:block">{n.region}</span>
                  <Icon name={on ? "minus" : "plus"} size={18} className={cx("shrink-0 self-center lg:hidden", on ? "text-brand-600" : "text-ink-400")} />
                  <Icon
                    name="arrow-right"
                    size={18}
                    className={cx(
                      "shrink-0 self-center transition-[opacity,transform] duration-300 max-lg:hidden",
                      on ? "translate-x-0 text-brand-600 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                    )}
                  />
                </button>
                {/* phone / tablet: the panel opens right under its row */}
                {on && (
                  <div className="pb-10 lg:hidden" role="tabpanel" aria-labelledby={`c1-tab-${n.id}`}>
                    <Panel network={n} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 hidden max-w-[40ch] text-sm leading-relaxed text-ink-500 lg:block">
          New media formats are added as they become available. Tell us what you need and we will check current inventory for you.
        </p>
      </div>

      {/* desktop: one panel beside the list */}
      <div className="hidden lg:col-span-7 lg:block" role="tabpanel" id={`c1-panel-${active.id}`} aria-labelledby={`c1-tab-${active.id}`}>
        <div key={active.id} className="rise">
          <Panel network={active} />
        </div>
      </div>
    </div>
  );
}
