"use client";

import { useState } from "react";
import { networks, placementIcons, type Network } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { GUIDES, Leader, Marker } from "@/components/shared/PlacementScenes";
import { useQuote } from "@/components/shared/Quote";
import { networkIcon } from "./networkIcon";
import { SectionHead } from "./sections";

/** One entry for each kind of media that is in the CMS, with its placements numbered through all its drawings. */
const guides = GUIDES.flatMap((g) => {
  const shown = g.networks.map((id) => networks.find((n) => n.id === id)).filter((n): n is Network => !!n);
  if (shown.length === 0) return [];
  const spots = g.views.flatMap((view) => view.spots.map((spot) => ({ ...spot, view })));
  return [{ id: g.id, views: g.views, spots, label: g.label ?? shown[0].name, icon: networkIcon(shown[0]) }];
});

/**
 * "Where will my ad be?", answered with a drawing for every kind of media. Pick one, then a number on the drawing
 * or in the list to light up that placement. Media with two drawings (the stand and the bus) show the one that fits.
 * With `own` it is the content of its own page, right under the page's heading.
 */
export function PlacementGuide({ own = false }: { own?: boolean }) {
  const { open } = useQuote();
  const [guideId, setGuideId] = useState(guides[0]?.id);
  const [active, setActive] = useState(0);
  const guide = guides.find((g) => g.id === guideId);
  if (!guide) return null;
  const spot = guide.spots[active];
  const { view } = spot;

  return (
    <section id="placements" className={cx(!own && "border-t border-white/10 bg-panel")}>
      <div className={cx("wrap pb-20 lg:pb-28", !own && "pt-20 lg:pt-28")}>
        {!own && (
          <SectionHead
            kicker="Placement guide"
            title={
              <>
                See where <span className="text-gold-400">your ad appears</span>
              </>
            }
          >
            Choose your media, then tap a number to light up that placement.
          </SectionHead>
        )}

        <div className={cx("flex flex-wrap gap-2", !own && "mt-12 lg:mt-14")} role="group" aria-label="Choose your media">
          {guides.map((g) => {
            const on = g.id === guideId;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setGuideId(g.id);
                  setActive(0);
                }}
                className={cx(
                  "flex items-center gap-2.5 rounded-full border px-5 py-3 text-copy font-semibold transition-colors",
                  on ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
                )}
              >
                <Icon name={g.icon} size={19} />
                {g.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid overflow-clip rounded-3xl border border-white/12 bg-night lg:grid-cols-12">
          <div className="flex flex-col justify-center p-3 py-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-white/12">
            {guide.views.length > 1 && (
              <div className="mb-6 flex flex-wrap justify-center gap-2" role="group" aria-label={`Drawings for ${guide.label}`}>
                {guide.views.map((v) => {
                  const on = v === view;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(guide.spots.findIndex((s) => s.view === v))}
                      className={cx(
                        "flex items-center gap-2 rounded-full px-4 py-2.5 text-note font-semibold transition-colors",
                        on ? "bg-white/15 text-white" : "text-white/65 hover:text-white",
                      )}
                    >
                      <Icon name={placementIcons[v.id] ?? v.icon} size={17} />
                      {v.label}
                    </button>
                  );
                })}
              </div>
            )}
            <svg viewBox="0 0 720 300" className="placement-dark w-full" role="group" aria-label={`Drawing: ${view.caption}, with the advertising placements`}>
              {view.draw(spot.id)}
              {guide.spots.map(
                (s, i) =>
                  s.view === view && s.leader && <Leader key={s.title} x1={s.leader[0]} y1={s.leader[1]} x2={s.leader[2]} y2={s.leader[3]} on={i === active} />,
              )}
              {guide.spots.map(
                (s, i) =>
                  s.view === view && (
                    <Marker key={s.title} n={i + 1} x={s.x} y={s.y} on={i === active} label={`${i + 1}: ${s.title}`} onSelect={() => setActive(i)} />
                  ),
              )}
            </svg>
            <p className="mt-4 text-center text-note text-white/60">{view.caption}. Simplified drawing, not to scale.</p>
          </div>

          <ol className="divide-y divide-white/10 border-t border-white/12 lg:col-span-5 lg:border-t-0">
            {guide.spots.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className={cx("transition-colors", on && "bg-card")}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className="flex w-full items-start gap-4 px-5 py-5 text-left [outline-offset:-4px] sm:px-7"
                  >
                    <span
                      className={cx(
                        "grid size-8 shrink-0 place-items-center rounded-full border-2 border-gold-400 text-note font-semibold transition-colors",
                        on ? "bg-gold-400 text-brand-950" : "text-gold-400",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block text-lead font-semibold leading-tight text-white">{s.title}</span>
                      <span className="mt-1 block text-note text-white/65">{s.where ?? s.view.label}</span>
                    </span>
                    <Icon name="chevron-down" size={20} className={cx("mt-1 shrink-0 text-white/60 transition-transform duration-300", on && "rotate-180")} />
                  </button>
                  {on && (
                    <div className="rise px-5 pb-6 pl-[4.25rem] sm:px-7 sm:pl-[4.75rem]">
                      <p className="text-copy leading-relaxed text-white/80">{s.text}</p>
                      <button
                        type="button"
                        onClick={() => open({ formatIds: [s.formatId] })}
                        className="label mt-5 inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-5 py-3.5 text-brand-950 transition-colors hover:bg-gold-300"
                      >
                        Enquire <Icon name="arrow-right" size={16} stroke={2.2} />
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
