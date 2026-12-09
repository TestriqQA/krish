"use client";

import { company, liveFormats, networkById, whatsappLink } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { QuoteForm, useQuote } from "@/components/shared/Quote";
import { usePlanner } from "./Planner";
import { card, monoLabel, sectionTitle } from "./ui";

/** Floating summary that appears as soon as one format is in the plan. */
export function PlanBar() {
  const { plan, clearPlan } = usePlanner();
  const { open } = useQuote();
  if (plan.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[4.9rem] z-30 flex justify-center px-3 md:bottom-6">
      <div
        className="rise pointer-events-auto flex items-center gap-2 rounded-2xl bg-ink-950 py-2 pl-4 pr-2 text-white shadow-[0_24px_60px_-12px_rgb(18_12_26/0.6)] sm:gap-3 sm:pl-5"
        role="status"
        aria-label={`${plan.length} ${plan.length === 1 ? "format" : "formats"} in your media plan`}
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold-400 font-mono text-[0.8rem] font-bold tabular-nums text-brand-950">
          {plan.length}
        </span>
        <span className="whitespace-nowrap text-[0.9rem] font-medium">
          {plan.length === 1 ? "format" : "formats"} <span className="hidden sm:inline">in your plan</span>
        </span>
        <button
          type="button"
          onClick={clearPlan}
          aria-label="Clear your media plan"
          className="grid size-9 place-items-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Icon name="trash" size={16} />
        </button>
        <button
          type="button"
          onClick={() => open({ formatIds: plan })}
          className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-[0.9rem] font-semibold text-ink-950 transition-colors hover:bg-gold-300"
        >
          Request quote <Icon name="arrow-right" size={16} stroke={2.1} />
        </button>
      </div>
    </div>
  );
}

/** The closing section: the plan on the left, the enquiry form on the right. */
/** `showChannels` is off on the contact page, which already lists phone, WhatsApp and email at the top. */
export function QuoteSection({ showChannels = true }: { showChannels?: boolean }) {
  const { plan, togglePlan } = usePlanner();
  const items = liveFormats.filter((f) => plan.includes(f.id));

  return (
    <section id="contact" className="border-t border-ink-200 bg-white">
      <div className="wrap grid gap-x-12 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className={monoLabel}>Request a quotation</p>
          <h2 className={cx(sectionTitle, "mt-3")}>Send us your plan. We&rsquo;ll price it for you.</h2>
          <p className="mt-5 max-w-[30rem] text-[1.02rem] leading-relaxed text-ink-600">
            Our sales team reviews every enquiry, checks current availability and replies with a quotation built around your campaign.
          </p>

          <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-50 p-5">
            <div className="flex items-center justify-between">
              <p className={monoLabel}>Your media plan</p>
              <p className="font-mono text-[0.8rem] font-semibold tabular-nums text-ink-950">
                {items.length} {items.length === 1 ? "format" : "formats"}
              </p>
            </div>
            {items.length > 0 ? (
              <ul className="mt-3 divide-y divide-ink-200">
                {items.map((f) => (
                  <li key={f.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <p className="text-[0.95rem] font-semibold text-ink-950">{f.short}</p>
                      <p className="text-[0.82rem] text-ink-500">
                        {networkById(f.network).name} · {f.scale}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePlan(f.id)}
                      aria-label={`Remove ${f.short} from your plan`}
                      className="grid size-9 place-items-center rounded-lg text-ink-400 transition-colors hover:bg-white hover:text-ink-900"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-600">
                Nothing added yet. Pick formats in the{" "}
                <a
                  href={pageHref(3, "", "formats")}
                  className="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-600"
                >
                  media catalogue
                </a>
                , or just send the form and tell us what you have in mind.
              </p>
            )}
          </div>

          {showChannels && (
            <ul className="mt-8 space-y-3 text-[0.98rem] font-semibold text-ink-950">
              <li>
                <a href={company.phoneHref} className="flex items-center gap-3 hover:text-brand-700">
                  <Icon name="phone" size={18} className="text-brand-600" /> {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-brand-700">
                  <Icon name="mail" size={18} className="shrink-0 text-brand-600" /> {company.email}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-700">
                  <Icon name="whatsapp" size={18} className="text-brand-600" /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          )}
        </div>

        <div className={cx(card, "p-6 sm:p-9 lg:col-span-7")}>
          <QuoteForm preset={{ formatIds: plan }} />
        </div>
      </div>
    </section>
  );
}
