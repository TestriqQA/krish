"use client";

import { useState } from "react";
import { placementIcons } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Leader, Marker, SCENES } from "@/components/shared/PlacementScenes";
import { useQuote } from "@/components/shared/Quote";
import { SectionHead } from "./sections";

/**
 * "Where will my ad be?", answered with a drawing. Pick a bus, a train or a station, then a number on the
 * drawing or in the list to light up that placement. The drawings are shared with Concept 3.
 */
export function PlacementGuide() {
  const { open } = useQuote();
  const [sceneId, setSceneId] = useState(SCENES[0].id);
  const [active, setActive] = useState(0);
  const scene = SCENES.find((s) => s.id === sceneId) ?? SCENES[0];

  return (
    <section id="placements" className="border-t border-white/10 bg-panel">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Placement guide"
          title={
            <>
              See where <span className="text-gold-400">your ad appears</span>
            </>
          }
        >
          Choose a setting, then tap a number to light up that placement.
        </SectionHead>

        <div className="mt-12 flex flex-wrap gap-2 lg:mt-14" role="group" aria-label="Choose a setting">
          {SCENES.map((s) => {
            const on = s.id === sceneId;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setSceneId(s.id);
                  setActive(0);
                }}
                className={cx(
                  "flex items-center gap-2.5 rounded-full border px-5 py-3 text-copy font-semibold transition-colors",
                  on ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
                )}
              >
                <Icon name={placementIcons[s.id] ?? s.icon} size={19} />
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid overflow-clip rounded-3xl border border-white/12 bg-night lg:grid-cols-12">
          <div className="flex flex-col justify-center p-3 py-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-white/12">
            <svg
              viewBox="0 0 720 300"
              className="placement-dark w-full"
              role="group"
              aria-label={`Drawing: advertising placements ${scene.label.toLowerCase()}`}
            >
              {scene.draw(active)}
              {scene.spots.map(
                (s, i) => s.leader && <Leader key={s.title} x1={s.leader[0]} y1={s.leader[1]} x2={s.leader[2]} y2={s.leader[3]} on={i === active} />,
              )}
              {scene.spots.map((s, i) => (
                <Marker key={s.title} n={i + 1} x={s.x} y={s.y} on={i === active} label={`${i + 1}: ${s.title}`} onSelect={() => setActive(i)} />
              ))}
            </svg>
            <p className="mt-4 text-center text-note text-white/60">{scene.caption}. Simplified drawing, not to scale.</p>
          </div>

          <ol className="divide-y divide-white/10 border-t border-white/12 lg:col-span-5 lg:border-t-0">
            {scene.spots.map((s, i) => {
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
                      <span className="mt-1 block text-note text-white/65">{s.where}</span>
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
