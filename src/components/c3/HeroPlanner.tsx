"use client";

import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { Icon } from "@/components/shared/Icon";
import { QuoteButton } from "@/components/shared/Quote";
import { cx } from "@/lib/site";
import { WHAT_OPTIONS, WHERE_OPTIONS, cityInRegion, filterFormats, usePlanner } from "./Planner";
import { btnPrimary, card, chip, monoLabel } from "./ui";

/**
 * The hero is the product: two questions (where? what?) narrow the catalogue,
 * the map answers back, and one button takes the visitor to the matching media.
 */
export function HeroPlanner() {
  const { filters, setFilter } = usePlanner();
  const matches = filterFormats({ ...filters, network: "all", upcoming: false });
  const whereLabel = WHERE_OPTIONS.find((o) => o.id === filters.where)!.label;

  function showMatches() {
    setFilter("network", "all");
    document.getElementById("formats")?.scrollIntoView();
  }

  return (
    <section id="top" className="relative overflow-hidden">
      {/* drafting-paper dots, fading out towards the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgb(105_51_145/0.16)_1px,transparent_0)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[44rem] rounded-full bg-brand-200/50 blur-[110px]" />

      <div className="wrap relative grid items-start gap-x-12 gap-y-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-6">
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-brand-700">
            <span className="size-1.5 rounded-full bg-gold-500" />
            Transit media planner · Maharashtra
          </p>
          <h1 className="rise rise-1 mt-6 text-[clamp(2.5rem,5.3vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-950">
            Plan your transit campaign across <span className="text-brand-600">Maharashtra.</span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-[34rem] text-[1.1rem] leading-relaxed text-ink-600">
            Tell us where you want to be seen and what kind of media you need. See the formats that fit, build a plan, and get a quotation made for it.
          </p>

          {/* the planner */}
          <div className={cx(card, "rise rise-3 mt-9 p-5 sm:p-7")}>
            <fieldset>
              <legend className="flex items-center gap-3 text-[0.98rem] font-semibold text-ink-950">
                <span className="grid size-6 place-items-center rounded-full bg-brand-600 font-mono text-[0.72rem] font-semibold text-white">1</span>
                Where do you want to be seen?
              </legend>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {WHERE_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={filters.where === o.id}
                    onClick={() => setFilter("where", o.id)}
                    className={chip(filters.where === o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6 border-t border-ink-100 pt-6">
              <legend className="float-left flex w-full items-center gap-3 text-[0.98rem] font-semibold text-ink-950">
                <span className="grid size-6 place-items-center rounded-full bg-brand-600 font-mono text-[0.72rem] font-semibold text-white">2</span>
                What kind of media?
              </legend>
              <div className="clear-both flex flex-wrap gap-2 pt-3.5">
                {WHAT_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={filters.what === o.id}
                    onClick={() => setFilter("what", o.id)}
                    className={chip(filters.what === o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-100 pt-6">
              <p className="text-[0.95rem] text-ink-600" aria-live="polite">
                <span className="mr-1.5 font-mono text-[1.5rem] font-semibold tabular-nums tracking-tight text-ink-950">{matches.length}</span>
                {matches.length === 1 ? "format matches" : "formats match"}
              </p>
              {matches.length > 0 ? (
                <button type="button" onClick={showMatches} className={btnPrimary}>
                  Show matching media <Icon name="arrow-down" size={17} stroke={2} />
                </button>
              ) : (
                <QuoteButton className={btnPrimary}>
                  Ask our team <Icon name="arrow-right" size={17} stroke={2} />
                </QuoteButton>
              )}
            </div>
          </div>
        </div>

        {/* the map answers back */}
        <div className="rise rise-2 relative lg:col-span-6 lg:pt-4">
          <div className={cx(card, "p-5 sm:p-7")}>
            <div className="flex items-center justify-between gap-4">
              <p className={monoLabel}>Coverage</p>
              <p className="rounded-full bg-brand-50 px-3 py-1 text-[0.8rem] font-medium text-brand-700">{whereLabel}</p>
            </div>
            <MaharashtraMap
              tone="light"
              id="c3-map"
              className="mt-3"
              cityFilter={cityInRegion(filters.where)}
              rail={{
                western: filters.where === "all" || filters.where === "mumbai" || filters.where === "surat-corridor",
                central: filters.where === "all" || filters.where === "mumbai" || filters.where === "navi-mumbai",
              }}
            />
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink-100 pt-4 text-[0.8rem] text-ink-600">
              <span className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-brand-600 shadow-[0_0_0_3px_#ffc905]" /> Media available
              </span>
              <span className="flex items-center gap-2">
                <span className="h-0.5 w-5 bg-brand-600" /> Rail corridor
              </span>
              <span className="ml-auto text-ink-500">Illustrative map</span>
            </div>
          </div>

          {/* a data chip, pinned over the empty south-east corner of the map */}
          <div className={cx(card, "absolute -right-4 bottom-[5.25rem] hidden w-44 p-4 xl:block")}>
            <p className={monoLabel}>Nagpur Metro</p>
            <p className="mt-1.5 font-mono text-[1.7rem] font-semibold leading-none tracking-tight text-ink-950">829</p>
            <p className="mt-1 text-[0.82rem] text-ink-600">illuminated boards</p>
          </div>
        </div>
      </div>
    </section>
  );
}
