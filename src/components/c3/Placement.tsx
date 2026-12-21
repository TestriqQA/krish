"use client";

import { useState } from "react";
import { formats } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Leader, Marker, SCENES } from "@/components/shared/PlacementScenes";
import { PlanToggle } from "./Catalogue";
import { card, monoLabel, sectionTitle } from "./ui";

/* ------------------------------------------------------------------ Explorer */

/**
 * "Where will my ad actually be?" — answered with a drawing instead of a paragraph.
 * Pick a setting, then tap a number on the drawing (or in the list) to light up that placement.
 */
export function Placement() {
  const [sceneId, setSceneId] = useState(SCENES[0].id);
  const [active, setActive] = useState(0);
  const scene = SCENES.find((s) => s.id === sceneId)!;

  return (
    <section id="placements" className="border-t border-ink-200">
      <div className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className={monoLabel}>Placement guide</p>
            <h2 className={cx(sectionTitle, "mt-3")}>See exactly where your ad appears.</h2>
          </div>
          <p className="max-w-[26rem] text-[1rem] leading-relaxed text-ink-600">
            Choose a setting, then tap a number to highlight that placement and add it to your plan.
          </p>
        </div>

        <div className={cx(card, "mt-9 overflow-hidden")}>
          <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-ink-200 bg-ink-50 p-2" role="tablist" aria-label="Choose a setting">
            {SCENES.map((s) => {
              const on = s.id === sceneId;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setSceneId(s.id);
                    setActive(0);
                  }}
                  className={cx(
                    "flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-[0.93rem] font-semibold transition-colors",
                    on ? "bg-white text-brand-700 shadow-[0_1px_3px_rgb(18_12_26/0.12)]" : "text-ink-600 hover:text-ink-950",
                  )}
                >
                  <Icon name={s.icon} size={18} />
                  {s.label}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-center p-4 sm:p-8 lg:col-span-7 lg:border-r lg:border-ink-200">
              <svg viewBox="0 0 720 300" className="w-full" role="group" aria-label={`Diagram: advertising placements ${scene.label.toLowerCase()}`}>
                {scene.draw(active)}
                {scene.spots.map(
                  (s, i) => s.leader && <Leader key={s.title} x1={s.leader[0]} y1={s.leader[1]} x2={s.leader[2]} y2={s.leader[3]} on={i === active} />,
                )}
                {scene.spots.map((s, i) => (
                  <Marker key={s.title} n={i + 1} x={s.x} y={s.y} on={i === active} label={`${i + 1}: ${s.title}`} onSelect={() => setActive(i)} />
                ))}
              </svg>
              <p className="mt-2 text-center text-[0.82rem] text-ink-500">{scene.caption} · simplified drawing, not to scale</p>
            </div>

            <ol className="divide-y divide-ink-100 lg:col-span-5">
              {scene.spots.map((s, i) => {
                const on = i === active;
                const format = formats.find((f) => f.id === s.formatId)!;
                return (
                  <li key={s.title} className={cx("transition-colors", on && "bg-brand-50/60")}>
                    <button type="button" onClick={() => setActive(i)} aria-expanded={on} className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-7">
                      <span
                        className={cx(
                          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 font-mono text-[0.78rem] font-bold transition-colors",
                          on ? "border-gold-400 bg-gold-400 text-brand-950" : "border-brand-600 bg-white text-brand-700",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[1.02rem] font-semibold text-ink-950">{s.title}</span>
                        <span className="mt-0.5 block text-[0.82rem] text-ink-500">{s.where}</span>
                      </span>
                      <Icon name="chevron-down" size={18} className={cx("mt-1 shrink-0 text-ink-400 transition-transform duration-300", on && "rotate-180")} />
                    </button>
                    {on && (
                      <div className="rise px-5 pb-5 pl-16 sm:px-7 sm:pl-[4.5rem]">
                        <p className="text-[0.94rem] leading-relaxed text-ink-700">{s.text}</p>
                        <div className="mt-4 flex max-w-[15rem]">
                          <PlanToggle format={format} />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
