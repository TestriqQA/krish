import { about, company, divisions, faqs, gallery, installations, msrtcReach, networks, process, sectors, stats, strengths } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img, Logo } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";
import { btnGhost, btnPrimary, card, monoLabel, sectionTitle } from "./ui";

/* ------------------------------------------------------------------ Numbers */

export function Kpis() {
  return (
    <section aria-label="Our network in numbers" className="relative">
      <div className="wrap pb-16 lg:pb-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-white p-5 lg:p-6">
              <dt className="mt-2.5">
                <span className="block text-[0.92rem] font-medium leading-snug text-ink-900">{s.label}</span>
                <span className={cx(monoLabel, "mt-1.5 block normal-case tracking-normal")}>{s.detail}</span>
              </dt>
              <dd className="font-mono text-[2.5rem] font-semibold leading-none tracking-[-0.04em] text-brand-700">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ How it works + why Krish */

export function HowWhy() {
  return (
    <section id="about" className="border-t border-ink-200 bg-white">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={cx(card, "p-7 lg:p-10")}>
            <p className={monoLabel}>How booking works</p>
            <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-950">
              From plan to live, with one team.
            </h2>
            <ol className="mt-8">
              {process.map((step, i) => (
                <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 pb-7 last:pb-0">
                  {i < process.length - 1 && <span aria-hidden="true" className="absolute left-[1.07rem] top-9 h-[calc(100%-2.25rem)] w-px bg-ink-200" />}
                  <span className="grid size-9 place-items-center rounded-full border border-brand-200 bg-brand-50 font-mono text-[0.86rem] font-semibold text-brand-700">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[1.05rem] font-semibold text-ink-950">{step.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-brand-950 p-7 text-white lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-brand-600/50 blur-[90px]" />
            <div className="relative">
              <p className={cx(monoLabel, "text-gold-400")}>Why plan with Krish</p>
              <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                One partner. Multiple media. Maharashtra-wide.
              </h2>
              <ul className="mt-8 space-y-5">
                {strengths.map((s) => (
                  <li key={s.title} className="grid grid-cols-[1.75rem_1fr] gap-x-3">
                    <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Icon name="check" size={14} stroke={2.8} />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] font-semibold">{s.title}</h3>
                      <p className="mt-1 text-[0.93rem] leading-relaxed text-brand-200">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-white/15 pt-5 text-[0.78rem] leading-relaxed text-brand-300">* {company.disclaimer}</p>
            </div>
          </div>
        </div>

        {/* the company behind it */}
        <div className={cx(card, "mt-6 grid gap-x-12 gap-y-8 p-7 lg:grid-cols-12 lg:p-10")}>
          <div className="lg:col-span-5">
            <p className={monoLabel}>The company</p>
            <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-950">Part of {company.legalName}</h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-700">{about.lead}</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{about.body}</p>
            <p className="mt-6 flex flex-wrap gap-2.5">
              <a href={pageHref(3, "about")} className={btnGhost}>
                About us <Icon name="arrow-right" size={16} stroke={2} />
              </a>
              <a href={pageHref(3, "team")} className={btnGhost}>
                Our team <Icon name="arrow-right" size={16} stroke={2} />
              </a>
            </p>
          </div>
          <div className="lg:col-span-7">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 md:grid-cols-4">
              {about.facts.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end bg-ink-50 p-4">
                  <dt className="mt-1.5 text-[0.8rem] leading-snug text-ink-600">{label}</dt>
                  <dd className="font-mono text-[1.45rem] font-semibold leading-none tracking-[-0.03em] text-ink-950">{value}</dd>
                </div>
              ))}
            </dl>
            <p className={cx(monoLabel, "mt-7")}>Business divisions</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {divisions.map((d) => (
                <li key={d.title} className={cx("rounded-xl border px-4 py-3", d.current ? "border-brand-300 bg-brand-50" : "border-ink-200")}>
                  <p className={cx("flex items-center gap-2 text-[0.96rem] font-semibold", d.current ? "text-brand-700" : "text-ink-950")}>
                    {d.title}
                    {d.current && (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-gold-400 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-brand-950">
                        You are here
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-ink-600">{d.items.join(" · ")}</p>
                </li>
              ))}
            </ul>
            <p className={cx(monoLabel, "mt-7")}>Who we work with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sectors.map((s) => (
                <li key={s} className="rounded-full border border-ink-200 px-3 py-1.5 text-[0.84rem] text-ink-700">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ In the field */

export function Field() {
  return (
    <section id="coverage" className="border-t border-ink-200">
      <div className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className={monoLabel}>In the field</p>
            <h2 className={cx(sectionTitle, "mt-3")}>What the media looks like in place.</h2>
          </div>
          <p className="max-w-[26rem] text-[1rem] leading-relaxed text-ink-600">
            MSRTC photos are from our boards installed at bus stands. Other networks are shown with representative visuals.
          </p>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <li key={g.image} className={cx("group relative overflow-hidden rounded-2xl bg-ink-100", [0, 3, 4, 7].includes(i) && "col-span-2")}>
              <Img
                name={g.image}
                alt={g.alt}
                className="h-44 w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-105 sm:h-56 lg:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent p-4 pt-12">
                <p className="text-[0.95rem] font-semibold text-white">{g.format}</p>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-white/75">{g.network}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* more real MSRTC installations */}
        <div className={cx(card, "mt-6 p-5 sm:p-6")}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="text-[1.05rem] font-semibold text-ink-950">
              Boards installed at <span className="font-mono text-brand-700">{msrtcReach.stands}</span> MSRTC bus stands
            </p>
            <p className={monoLabel}>{msrtcReach.districts} districts · a few of them below</p>
          </div>
          <ul className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-6">
            {installations.map((p) => (
              <li key={p.image}>
                <Img name={p.image} alt={p.alt} className="aspect-square w-full rounded-xl bg-ink-100 object-cover" />
                <p className="mt-2 text-[0.85rem] font-semibold leading-tight text-ink-950">{p.city}</p>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.06em] text-ink-500">{p.stand}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function Faq() {
  return (
    <section id="faq" className="border-t border-ink-200">
      <div className="wrap grid gap-x-12 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className={monoLabel}>Before you book</p>
          <h2 className={cx(sectionTitle, "mt-3")}>Common questions, answered.</h2>
          <p className="mt-5 text-[1rem] leading-relaxed text-ink-600">Still unsure about something? Ask us — a short message is enough.</p>
          <QuoteButton className={cx(btnPrimary, "mt-6")}>
            Ask our team <Icon name="arrow-right" size={17} stroke={2} />
          </QuoteButton>
        </div>
        <div className="space-y-2.5 lg:col-span-8">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-ink-200 bg-white transition-colors open:border-brand-200 open:bg-brand-50/40"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-6 px-5 py-4 text-[1.04rem] font-semibold text-ink-950 sm:px-6">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-100 text-ink-700 transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                  <Icon name="plus" size={16} stroke={2} />
                </span>
              </summary>
              <p className="max-w-[70ch] px-5 pb-5 text-[0.98rem] leading-relaxed text-ink-700 sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Footer */

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50 pb-24 md:pb-0">
      <div className="wrap grid gap-x-12 gap-y-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="h-14 w-auto" />
          <p className="mt-6 text-[1.05rem] font-semibold tracking-[-0.01em] text-brand-700">{company.tagline}</p>
          <p className="mt-2 max-w-[34ch] text-[0.92rem] leading-relaxed text-ink-600">
            Outdoor and transit advertising across Maharashtra, from {company.legalName}
          </p>
          <ul className="mt-6 flex gap-2">
            {(["linkedin", "instagram", "facebook"] as const).map((s) => (
              <li key={s}>
                <a
                  href="#top"
                  aria-label={s}
                  className="grid size-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                >
                  <Icon name={s} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Media network" className="lg:col-span-2">
          <p className={monoLabel}>Media network</p>
          <ul className="mt-4 space-y-2.5 text-[0.94rem] text-ink-800">
            {networks.map((n) => (
              <li key={n.id}>
                <a href={pageHref(3, "", "formats")} className="hover:text-brand-700">
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore" className="lg:col-span-2">
          <p className={monoLabel}>Explore</p>
          <ul className="mt-4 space-y-2.5 text-[0.94rem] text-ink-800">
            {[
              ["Media catalogue", pageHref(3, "", "formats")],
              ["Placement guide", pageHref(3, "", "placements")],
              ["About KIPL", pageHref(3, "about")],
              ["Our team", pageHref(3, "team")],
              ["FAQ", pageHref(3, "", "faq")],
              ["Contact us", pageHref(3, "contact")],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="hover:text-brand-700">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
          {company.offices.map((o) => (
            <address key={o.label} className="not-italic">
              <p className={monoLabel}>{o.label}</p>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-800">
                {o.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>
          ))}
        </div>
      </div>

      <div className="border-t border-ink-200">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.8rem] text-ink-500 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} All rights reserved.
          </p>
          <p className="max-w-[60ch] lg:text-center">{company.disclaimer}</p>
          <p className="flex gap-5">
            <a href="#top" className="hover:text-ink-900">
              Privacy policy
            </a>
            <a href="#top" className="hover:text-ink-900">
              Terms of use
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
