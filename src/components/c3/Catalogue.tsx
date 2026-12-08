"use client";

import { liveFormats, networkById, networks, type MediaFormat } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { useQuote } from "@/components/shared/Quote";
import { WHAT_OPTIONS, WHERE_OPTIONS, filterFormats, usePlanner } from "./Planner";
import { card, chip, monoLabel, sectionTitle } from "./ui";

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;

/* ------------------------------------------------------------------ Add-to-plan button */

export function PlanToggle({ format, compact = false }: { format: MediaFormat; compact?: boolean }) {
  const { inPlan, togglePlan } = usePlanner();
  const on = inPlan(format.id);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => togglePlan(format.id)}
      aria-label={on ? `Remove ${format.name} from your plan` : `Add ${format.name} to your plan`}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl border text-[0.9rem] font-semibold transition-colors",
        compact ? "size-10" : "flex-1 px-4 py-2.5",
        on ? "border-brand-600 bg-brand-600 text-white hover:bg-brand-700" : "border-ink-200 bg-white text-ink-900 hover:border-brand-400 hover:text-brand-700",
      )}
    >
      <Icon name={on ? "check" : "plus"} size={17} stroke={2.1} />
      {!compact && (on ? "In your plan" : "Add to plan")}
    </button>
  );
}

/* ------------------------------------------------------------------ Format card */

function FormatCard({ format }: { format: MediaFormat }) {
  const network = networkById(format.network);
  const { open } = useQuote();
  const { inPlan } = usePlanner();
  const live = format.status === "available";
  const picked = inPlan(format.id);

  return (
    <li
      className={cx(
        card,
        "flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-300",
        picked && "border-brand-400 shadow-[0_0_0_3px_var(--color-brand-100)]",
      )}
    >
      <div className="relative overflow-hidden bg-ink-100">
        <Img name={format.image} alt={format.imageAlt} className={cx("aspect-[16/10] w-full object-cover", !live && "opacity-70 saturate-50")} />
        <span
          className={cx(
            "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.72rem] font-semibold backdrop-blur",
            live ? "bg-white/92 text-ink-900" : "bg-gold-400 text-brand-950",
          )}
        >
          {live && <span className="size-1.5 rounded-full bg-[#16a34a]" />}
          {live ? "Available" : "Coming soon"}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-ink-950/75 px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-white backdrop-blur">
          {format.kind}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[0.82rem] font-medium text-brand-700">
            <Icon name={MODE_ICON[network.mode]} size={15} />
            {network.name}
          </p>
          {live && <p className="font-mono text-[0.82rem] font-semibold tabular-nums text-ink-950">{format.scale}</p>}
        </div>
        <h3 className="mt-2 text-[1.14rem] font-semibold leading-snug tracking-[-0.015em] text-ink-950">{format.name}</h3>
        <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-600">{format.summary}</p>

        {format.specs.length > 0 && (
          <dl className="mt-4 space-y-2 border-t border-ink-100 pt-4">
            {format.specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6.75rem_1fr] gap-x-3 text-[0.86rem]">
                <dt className={cx(monoLabel, "pt-[0.2rem]")}>{label}</dt>
                <dd className="font-medium leading-snug text-ink-900">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex gap-2 pt-5">
          {live ? (
            <>
              <PlanToggle format={format} />
              <button
                type="button"
                onClick={() => open({ formatIds: [format.id] })}
                aria-label={`Enquire about ${format.name}`}
                className="grid size-[2.7rem] shrink-0 place-items-center rounded-xl border border-ink-200 text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-700"
              >
                <Icon name="arrow-up-right" size={17} stroke={2} />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => open({ networks: [format.network] })}
              className="flex-1 rounded-xl border border-dashed border-ink-300 px-4 py-2.5 text-[0.9rem] font-semibold text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-700"
            >
              Register interest
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ Catalogue */

export function Catalogue() {
  const { filters, setFilter, resetFilters } = usePlanner();
  const list = filterFormats(filters);
  const filtered = filters.where !== "all" || filters.what !== "all" || filters.network !== "all";

  return (
    <section id="formats" className="border-t border-ink-200 bg-white">
      <div className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className={monoLabel}>Media catalogue</p>
            <h2 className={cx(sectionTitle, "mt-3")}>Every format, with the facts you need.</h2>
          </div>
          <p className="max-w-[26rem] text-[1rem] leading-relaxed text-ink-600">
            Sizes, quantities and minimum bookings are listed for each format. Add the ones you like to your plan and we&rsquo;ll price it for you.
          </p>
        </div>

        {/* filters */}
        <div className="sticky top-[4.5rem] z-30 -mx-5 mt-9 border-y border-ink-200 bg-white/95 px-5 py-3.5 backdrop-blur sm:-mx-8 sm:px-8 lg:top-20 lg:mx-0 lg:rounded-2xl lg:border lg:px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Filter by network">
              {[{ id: "all" as const, name: "All networks" }, ...networks].map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={filters.network === n.id}
                  onClick={() => setFilter("network", n.id)}
                  className={chip(filters.network === n.id)}
                >
                  {n.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <label className="flex items-center gap-2 text-[0.86rem] text-ink-700">
                <span className="sr-only sm:not-sr-only">Where</span>
                <select
                  value={filters.where}
                  onChange={(e) => setFilter("where", e.target.value as typeof filters.where)}
                  className="field !w-auto !rounded-lg !py-1.5 !pl-3 !text-[0.86rem]"
                >
                  {WHERE_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2 text-[0.86rem] text-ink-700">
                <span className="sr-only sm:not-sr-only">Media</span>
                <select
                  value={filters.what}
                  onChange={(e) => setFilter("what", e.target.value as typeof filters.what)}
                  className="field !w-auto !rounded-lg !py-1.5 !pl-3 !text-[0.86rem]"
                >
                  {WHAT_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2 text-[0.86rem] text-ink-700">
                <input
                  type="checkbox"
                  checked={filters.upcoming}
                  onChange={(e) => setFilter("upcoming", e.target.checked)}
                  className="size-4 accent-(--accent)"
                />
                Coming soon
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-[0.9rem] text-ink-600" aria-live="polite">
            Showing <span className="font-semibold tabular-nums text-ink-950">{list.length}</span> {list.length === 1 ? "format" : "formats"}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[0.9rem] font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-600"
            >
              Clear filters
            </button>
          )}
        </div>

        {list.length > 0 ? (
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((f) => (
              <FormatCard key={f.id} format={f} />
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-ink-300 px-6 py-16 text-center">
            <p className="text-[1.15rem] font-semibold text-ink-950">No formats match these filters yet.</p>
            <p className="mx-auto mt-2 max-w-md text-[0.95rem] text-ink-600">
              Try a wider area or a different kind of media — or tell us what you need and we&rsquo;ll check for you.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl border border-ink-200 px-5 py-2.5 text-[0.92rem] font-semibold text-ink-900 hover:border-ink-400"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Compare table */

export function Compare() {
  return (
    <section className="border-t border-ink-200">
      <div className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className={monoLabel}>At a glance</p>
            <h2 className={cx(sectionTitle, "mt-3")}>Compare formats side by side.</h2>
          </div>
          <p className="max-w-[26rem] text-[1rem] leading-relaxed text-ink-600">
            Everything that is available today, in one table. Rates are quoted for your plan, so they are not listed here.
          </p>
        </div>

        <div className={cx(card, "mt-9 overflow-hidden")}>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-left text-[0.92rem]">
              <thead>
                <tr className="border-b border-ink-200 bg-ink-50">
                  {["Format", "Network", "Type", "Placement", "Scale", "Good to know", ""].map((h, i) => (
                    <th key={i} scope="col" className={cx(monoLabel, "whitespace-nowrap px-5 py-3.5 font-medium")}>
                      {h || <span className="sr-only">Add to plan</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {liveFormats.map((f) => {
                  const n = networkById(f.network);
                  const note = f.specs.find(([label]) => /minimum|spot|size|options/i.test(label)) ?? f.specs[0];
                  return (
                    <tr key={f.id} className="border-b border-ink-100 transition-colors last:border-b-0 hover:bg-brand-50/50">
                      <th scope="row" className="px-5 py-3.5 font-semibold text-ink-950">
                        {f.short}
                      </th>
                      <td className="whitespace-nowrap px-5 py-3.5 text-ink-700">
                        <span className="flex items-center gap-2">
                          <Icon name={MODE_ICON[n.mode]} size={15} className="text-brand-600" />
                          {n.name}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-ink-700">{f.kind}</td>
                      <td className="px-5 py-3.5 text-ink-700">{f.placement}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-[0.86rem] font-semibold tabular-nums text-ink-950">{f.scale}</td>
                      <td className="px-5 py-3.5 text-ink-700">
                        <span className="text-ink-500">{note[0]}:</span> {note[1]}
                      </td>
                      <td className="px-5 py-2.5 text-right">
                        <PlanToggle format={f} compact />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
