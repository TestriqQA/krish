"use client";

import { useState } from "react";
import { formats, liveFormats, networkById, networks, upcomingFormats, type NetworkId } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { useQuote } from "@/components/shared/Quote";

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;

/**
 * "What's available" as a station departure board: one row per format, filtered by network.
 * It answers the first question every media buyer asks — without a price in sight.
 */
export function Board() {
  const [filter, setFilter] = useState<NetworkId | "all">("all");
  const { open } = useQuote();
  const rows = formats.filter((f) => filter === "all" || f.network === filter);

  return (
    <div>
      {/* filter tabs */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter formats by network">
        {[{ id: "all" as const, name: "All networks" }, ...networks].map((n) => {
          const on = filter === n.id;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(n.id)}
              className={cx(
                "label shrink-0 rounded-full border px-5 py-3 transition-colors",
                on ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
              )}
            >
              {n.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-clip rounded-3xl border border-white/12 bg-panel">
        {/* board header */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/12 px-5 py-4 sm:px-7">
          <p className="label flex items-center gap-3 text-white/60">
            <span className="relative flex size-2">
              <span className="map-pulse absolute inline-flex size-full rounded-full bg-gold-400" />
              <span className="relative inline-flex size-2 rounded-full bg-gold-400" />
            </span>
            Media availability
          </p>
          <p className="label tabular-nums text-white/60">
            <span className="text-gold-400">{liveFormats.length}</span> available · {upcomingFormats.length} coming soon
          </p>
        </div>

        {/* column heads — desktop */}
        <div className="label hidden grid-cols-[minmax(0,2.4fr)_minmax(0,1.3fr)_5.5rem_minmax(0,1fr)_8.5rem_3rem] gap-x-5 border-b border-white/12 px-7 py-3.5 text-white/60 lg:grid">
          <span>Format</span>
          <span>Network</span>
          <span>Type</span>
          <span>Scale</span>
          <span>Status</span>
          <span className="sr-only">Enquire</span>
        </div>

        <ul>
          {rows.map((f) => {
            const n = networkById(f.network);
            const live = f.status === "available";
            return (
              <li key={f.id} className="group relative border-b border-white/[0.07] last:border-b-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gold-400 transition-transform duration-300 ease-out-expo group-hover:scale-y-100"
                />
                <div className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1.5 px-5 py-4 transition-colors group-hover:bg-white/[0.035] sm:px-7 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.3fr)_5.5rem_minmax(0,1fr)_8.5rem_3rem] lg:py-[1.05rem]">
                  <p className={cx("text-copy font-semibold leading-snug", live ? "text-white" : "text-white/55")}>{f.name}</p>

                  <p className="col-start-1 flex items-center gap-2.5 text-note text-white/65 lg:col-start-auto">
                    <Icon name={MODE_ICON[n.mode]} size={16} className="shrink-0 text-brand-300" />
                    {n.name}
                    <span className="text-white/55 lg:hidden">· {f.kind}</span>
                  </p>

                  <p className="hidden text-note text-white/65 lg:block">{f.kind}</p>
                  <p className="hidden text-copy font-semibold tabular-nums text-white lg:block">{live ? f.scale : "—"}</p>

                  <p
                    className={cx(
                      "label col-start-2 row-start-1 flex items-center gap-2 justify-self-end lg:col-start-auto lg:row-start-auto lg:justify-self-start",
                      live ? "text-gold-400" : "text-white/60",
                    )}
                  >
                    <span
                      className={cx(
                        "size-1.5 rounded-full",
                        live ? "bg-gold-400 shadow-[0_0_10px_2px_color-mix(in_srgb,var(--color-gold-400)_55%,transparent)]" : "border border-white/45",
                      )}
                    />
                    {live ? "Available" : "Coming soon"}
                  </p>

                  <button
                    type="button"
                    onClick={() => open({ networks: [f.network], formatIds: live ? [f.id] : undefined })}
                    aria-label={`Enquire about ${f.name} on ${n.name}`}
                    className="col-start-2 row-start-2 grid size-10 place-items-center justify-self-end rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 lg:col-start-auto lg:row-start-auto"
                  >
                    <Icon name="arrow-up-right" size={17} stroke={1.9} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
