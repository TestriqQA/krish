"use client";

import { createContext, useCallback, useContext, useId, useMemo, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { company, liveFormats, networks, whatsappLink, type NetworkId } from "@/content/site";
import { checkOnLeave, checks, MOST, tidyPhone } from "@/lib/formRules";
import { bringIntoView, sendForm } from "@/lib/sendForm";
import { cx } from "@/lib/site";
import { Icon } from "./Icon";
import { SpamTrap } from "./SpamTrap";

/* ------------------------------------------------------------------ Context */

type Preset = { networks?: NetworkId[]; formatIds?: string[] };
type Ctx = { open: (preset?: Preset) => void };

const QuoteContext = createContext<Ctx | null>(null);

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}

/**
 * Wraps the pages and owns the single "Request a quotation" dialog.
 * Any button on the page opens it through useQuote().open(), optionally pre-selecting networks or formats.
 * The dialog is a native <dialog>: focus trapping, Esc to close and the backdrop come from the browser.
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [preset, setPreset] = useState<Preset>({});
  const [instance, setInstance] = useState(0);

  const open = useCallback((next: Preset = {}) => {
    setPreset(next);
    setInstance((n) => n + 1); // fresh form every time it opens
    ref.current?.showModal();
  }, []);
  const close = useCallback(() => ref.current?.close(), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <dialog
        ref={ref}
        className="quote-dialog"
        aria-labelledby="quote-dialog-title"
        onClick={(e) => {
          if (e.target === ref.current) close(); // click on the backdrop
        }}
      >
        <div className="relative p-6 sm:p-9">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-(--muted) transition-colors hover:bg-(--field-bg) hover:text-(--fg)"
          >
            <Icon name="close" size={20} />
          </button>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-(--accent-text)">Request a quotation</p>
          <h2 id="quote-dialog-title" className="mt-2 pr-10 font-display text-[1.75rem] leading-[1.1] text-(--fg) sm:text-[2.1rem]">
            Tell us about your campaign
          </h2>
          <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-(--muted)">
            Share a few details and our sales team will come back with media options and a quotation built for you.
          </p>
          <QuoteForm key={instance} preset={preset} onDone={close} className="mt-7" />
        </div>
      </dialog>
    </QuoteContext.Provider>
  );
}

/** A button that opens the quote dialog. Styling is left to the place that uses it. */
export function QuoteButton({ children, className, preset }: { children: ReactNode; className?: string; preset?: Preset }) {
  const { open } = useQuote();
  return (
    <button type="button" className={className} onClick={() => open(preset)}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ Form */

type Errors = Partial<Record<"name" | "company" | "email" | "phone" | "cities" | "consent", string>>;

const TIMINGS = ["Within the next 30 days", "In 1 to 3 months", "More than 3 months away", "Just exploring for now"];

export function QuoteForm({ preset = {}, onDone, className }: { preset?: Preset; onDone?: () => void; className?: string }) {
  const uid = useId();
  const [picked, setPicked] = useState<NetworkId[]>(preset.networks ?? []);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"open" | "sending" | "failed">("open");
  const [sent, setSent] = useState<{ name: string } | null>(null);
  const planned = liveFormats.filter((f) => preset.formatIds?.includes(f.id));

  function toggle(id: NetworkId) {
    setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }

  /** Clears a field's error as soon as the visitor starts correcting it. */
  function onType(e: FormEvent<HTMLFormElement>) {
    const input = e.target as HTMLInputElement;
    if (input.name === "phone" && input.value !== tidyPhone(input.value)) input.value = tidyPhone(input.value);
    const name = input.name as keyof Errors;
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }
  function onLeave(e: FocusEvent<HTMLFormElement>) {
    const { name } = e.target;
    const wrong = checkOnLeave(e.target);
    if (wrong) setErrors((current) => ({ ...current, [name]: wrong }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    // in the order of the form, so the first mistake gets the focus
    const next: Errors = {};
    for (const key of ["name", "company", "email", "phone", "cities"] as const) {
      const wrong = checks[key](get(key));
      if (wrong) next[key] = wrong;
    }
    if (!data.get("consent")) next.consent = "Please tick this so we can reply to you.";
    setErrors(next);
    const [first] = Object.keys(next);
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    if ((await sendForm("enquiry", data)) === "sent") setSent({ name: get("name").split(" ")[0] });
    else setState("failed");
  }

  if (sent) {
    return (
      <div className={cx("rounded-(--radius) border border-(--line) bg-(--field-bg) p-6 sm:p-8", className)} role="status" ref={bringIntoView}>
        <span className="grid size-12 place-items-center rounded-full bg-(--accent) text-(--accent-fg)">
          <Icon name="check" size={24} stroke={2.2} />
        </span>
        <h3 className="mt-5 font-display text-2xl leading-tight text-(--fg)">Thank you, {sent.name}.</h3>
        <p className="mt-2 max-w-[48ch] text-[0.95rem] leading-relaxed text-(--muted)">
          Your enquiry has reached us. Our sales team will call you or write to you.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-(--radius) border border-(--line) px-4 py-2.5 text-sm font-semibold text-(--fg) transition-colors hover:border-(--fg)"
          >
            <Icon name="whatsapp" size={16} /> Continue on WhatsApp
          </a>
          {onDone && (
            <button type="button" onClick={onDone} className="rounded-(--radius) px-4 py-2.5 text-sm font-semibold text-(--muted) hover:text-(--fg)">
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  const label = "mb-1.5 block text-[0.82rem] font-medium text-(--fg)";
  const optional = <span className="font-normal text-(--muted)">(optional)</span>;
  const error = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1.5 text-[0.8rem] font-medium text-(--error)">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: keyof Errors) => ({ "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined });

  return (
    <form onSubmit={submit} onInput={onType} onChange={onType} onBlur={onLeave} noValidate className={cx("quote-form", className)}>
      {planned.length > 0 && (
        <div className="mb-6 rounded-(--radius) border border-(--line) bg-(--field-bg) p-4">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-(--muted)">
            Your media plan · {planned.length} {planned.length === 1 ? "format" : "formats"}
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {planned.map((f) => (
              <li key={f.id} className="rounded-full border border-(--line) bg-(--surface) px-3 py-1 text-[0.8rem] text-(--fg)">
                {f.short} <span className="text-(--muted)">· {networks.find((n) => n.id === f.network)?.name}</span>
              </li>
            ))}
          </ul>
          <input type="hidden" name="formats" value={planned.map((f) => `${f.short} (${networks.find((n) => n.id === f.network)?.name})`).join(", ")} />
        </div>
      )}

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            Your name
          </label>
          <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={MOST.line} className="field" {...aria("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-company`} className={label}>
            Company or brand
          </label>
          <input id={`${uid}-company`} name="company" autoComplete="organization" maxLength={MOST.line} className="field" {...aria("company")} />
          {error("company")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Work email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={MOST.line}
            className="field"
            {...aria("email")}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>
            Phone or WhatsApp
          </label>
          <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className="field" {...aria("phone")} />
          {error("phone")}
        </div>
      </div>

      {planned.length === 0 && (
        <fieldset className="mt-6">
          <legend className={label}>Which media are you interested in? {optional}</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {networks.map((n) => {
              const on = picked.includes(n.id);
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(n.id)}
                  className={cx(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.85rem] font-medium transition-colors",
                    on ? "border-(--accent) bg-(--accent) text-(--accent-fg)" : "border-(--line) text-(--fg) hover:border-(--muted)",
                  )}
                >
                  {on && <Icon name="check" size={14} stroke={2.4} />}
                  {n.name}
                </button>
              );
            })}
          </div>
          <input
            type="hidden"
            name="networks"
            value={networks
              .filter((n) => picked.includes(n.id))
              .map((n) => n.name)
              .join(", ")}
          />
        </fieldset>
      )}

      <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-timing`} className={label}>
            When would you like to start? {optional}
          </label>
          <select id={`${uid}-timing`} name="timing" className="field" defaultValue="">
            <option value="">Choose one</option>
            {TIMINGS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-city`} className={label}>
            Cities or regions {optional}
          </label>
          <input id={`${uid}-city`} name="cities" placeholder="e.g. Mumbai, Pune, Nagpur" maxLength={MOST.cities} className="field" {...aria("cities")} />
          {error("cities")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-msg`} className={label}>
          Anything else we should know? {optional}
        </label>
        <textarea id={`${uid}-msg`} name="message" rows={3} maxLength={MOST.message} className="field resize-y" />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[0.85rem] leading-snug text-(--muted)">
          <input type="checkbox" name="consent" className="mt-0.5 size-[1.05rem] shrink-0 accent-(--accent)" {...aria("consent")} />
          <span>I agree that {company.brand} may contact me about this enquiry. My details are used only for that purpose.</span>
        </label>
        {error("consent")}
      </div>

      <SpamTrap />

      {state === "failed" && (
        <p role="alert" className="mt-6 rounded-(--radius) border border-(--error) p-4 text-[0.9rem] leading-relaxed text-(--fg)">
          Your enquiry could not be sent. Please try again in a few minutes, or reach us{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
            on WhatsApp
          </a>{" "}
          or at{" "}
          <a href={`mailto:${company.email}`} className="wrap-anywhere font-semibold underline underline-offset-4">
            {company.email}
          </a>
          .
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          aria-disabled={state === "sending"}
          className="inline-flex items-center gap-2.5 rounded-[var(--button-radius,var(--radius))] bg-(--accent) px-6 py-3.5 text-[0.95rem] font-semibold text-(--accent-fg) transition-[filter,transform] hover:brightness-110 active:translate-y-px aria-disabled:cursor-progress aria-disabled:opacity-60"
        >
          {state === "sending" ? (
            "Sending…"
          ) : (
            <>
              Send enquiry <Icon name="arrow-right" size={18} stroke={2} />
            </>
          )}
        </button>
        <p className="text-[0.85rem] text-(--muted)">
          or call{" "}
          <a href={company.phoneHref} className="font-semibold text-(--fg) underline decoration-(--line) underline-offset-4 hover:decoration-(--fg)">
            {company.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
