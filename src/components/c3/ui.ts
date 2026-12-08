import { cx } from "@/lib/site";

/** Shared class recipes for Concept 3, so every card, chip and button stays consistent. */
export const card = "rounded-2xl border border-ink-200 bg-white shadow-[0_1px_2px_rgb(18_12_26/0.04),0_16px_40px_-22px_rgb(18_12_26/0.18)]";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-700";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-5 py-3 text-[0.95rem] font-semibold text-ink-900 transition-colors hover:border-ink-400";

export const chip = (on: boolean) =>
  cx(
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.88rem] font-medium transition-colors",
    on ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 bg-white text-ink-800 hover:border-brand-300 hover:text-brand-700",
  );

export const monoLabel = "font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-500";

export const sectionTitle = "text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink-950";
