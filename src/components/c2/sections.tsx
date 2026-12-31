import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { about, company, coverage, divisions, faqs, journey, networkById, networks, process, sectors, stats, strengths, whatsappLink } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { QuoteButton } from "@/components/shared/Quote";
import { SectionLink } from "@/components/shared/SectionLink";
import { Board } from "./Board";
import { CorporateSite } from "./CorporateSite";
import { RollingNumber } from "./RollingNumber";

/* ------------------------------------------------------------------ Small shared pieces */

export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cx("label flex items-center gap-3", dark ? "text-brand-900" : "text-gold-400")}>
      <span className={cx("h-[2px] w-8", dark ? "bg-brand-900" : "bg-gold-400")} aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({ kicker, title, children }: { kicker: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <Kicker>{kicker}</Kicker>
        <h2 className="display reveal mt-5 text-h2 text-white">{title}</h2>
      </div>
      {children && <div className="self-end text-copy leading-relaxed text-white/70 lg:col-span-4">{children}</div>}
    </div>
  );
}

/** The gold sections: a rounded panel set in from the screen edge, its content in line with the rest of the page. */
export function GoldPanel({ className, children, ...rest }: ComponentProps<"section">) {
  return (
    <section {...rest} className="p-3 text-brand-950 sm:p-5" style={{ "--focus": "var(--color-brand-950)" } as CSSProperties}>
      <div className="rounded-4xl bg-gold-400 lg:rounded-[calc(var(--radius-4xl)*1.25)]">
        <div className={cx("mx-auto w-full max-w-[calc(var(--page)+3.5rem)] px-6 sm:px-7", className)}>{children}</div>
      </div>
    </section>
  );
}

export const primaryBtn = "label rounded-full inline-flex items-center gap-3 bg-gold-400 px-7 py-[1.15rem] text-brand-950 transition-colors hover:bg-gold-300";

/** Stands in for content that Krish is still preparing. It goes away by itself with the first entry in the CMS. */
export function ComingSoon({ picture, title, text, children }: { picture?: ReactNode; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="reveal flex flex-col items-start gap-x-12 gap-y-8 rounded-3xl border border-dashed border-white/25 bg-card p-7 sm:p-10 lg:flex-row lg:items-center lg:p-12">
      {picture ?? (
        <span className="grid size-20 shrink-0 place-items-center rounded-full border border-gold-400/70 text-gold-400">
          <Icon name="clock" size={34} stroke={1.5} />
        </span>
      )}
      <div className="flex-1">
        <p className="display text-h3 text-white">{title}</p>
        <p className="mt-3 max-w-[54ch] text-copy leading-relaxed text-white/80">{text}</p>
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-4">{children}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ Availability board */

export function BoardSection() {
  return (
    <section id="board" className="relative">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Now available for brand advertising"
          title={
            <>
              What&rsquo;s on <span className="text-gold-400">the board</span>
            </>
          }
        >
          All our formats at a glance. Filter by network, then tap a row to ask about locations, dates and a quotation.
        </SectionHead>
        <div className="mt-12 lg:mt-14">
          <Board />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Numbers (gold band) */

/** The team can add and remove numbers in the CMS, so the row is as wide as there are numbers. */
const STATS_ROW: Record<number, string> = { 3: "md:grid-cols-3", 4: "lg:grid-cols-4", 5: "md:grid-cols-3 xl:grid-cols-5" };

export function StatsBand() {
  return (
    <GoldPanel aria-label="Our network in numbers" className="py-14 lg:py-20">
      <dl className={cx("grid grid-cols-2 gap-x-8 gap-y-10 xl:gap-x-10", STATS_ROW[stats.length] ?? "md:grid-cols-3 xl:grid-cols-6")}>
        {stats.map((s, i) => (
          <div key={s.label} className="reveal flex flex-col-reverse justify-end">
            <dt className="mt-3">
              <span className="label block text-brand-950">{s.label}</span>
              <span className="mt-1 block text-note text-brand-900/70">{s.detail}</span>
            </dt>
            <dd className="display text-stat">
              <RollingNumber value={s.value} delay={i * 140} />
            </dd>
          </div>
        ))}
      </dl>
    </GoldPanel>
  );
}

/* ------------------------------------------------------------------ Commuter journey (route line) */

export function Journey() {
  return (
    <section className="border-t border-white/10">
      <div className="wrap py-20 lg:py-24">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker>The commuter journey</Kicker>
            <h2 className="display reveal mt-5 text-h2 text-white">
              From first glance <span className="text-gold-400">to lasting recall</span>
            </h2>
          </div>
          <p className="self-end text-copy leading-relaxed text-white/70 lg:col-span-5">
            Transit media works by repetition. The same people see your brand at the stand, on the platform and during the ride — day after day.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-y-10 md:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute left-[0.7rem] top-0 h-full w-px bg-gradient-to-b from-gold-400 via-gold-400/60 to-gold-400/10 md:left-0 md:top-[0.7rem] md:h-px md:w-full md:bg-gradient-to-r"
          />
          {journey.map((step, i) => (
            <li key={step.title} className="reveal relative pl-12 md:pl-0 md:pr-8 md:pt-12">
              <span aria-hidden="true" className="absolute left-0 top-0 grid size-[1.45rem] place-items-center rounded-full border-2 border-gold-400 bg-night">
                <span className="size-1.5 rounded-full bg-gold-400" />
              </span>
              <p className="label text-white/60">Stop 0{i + 1}</p>
              <h3 className="display mt-2.5 text-title text-white md:text-copy lg:text-title">{step.title}</h3>
              <p className="mt-2 text-copy text-white/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Coverage */

/** With `own` it is the content of its own page, right under the page's heading. The same goes for Faq below. */
export function Coverage({ own = false }: { own?: boolean }) {
  return (
    <section id="coverage" className={cx("relative overflow-hidden", !own && "border-t border-white/10")}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 size-[52rem] -translate-y-1/2 rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div className={cx("wrap relative grid items-center gap-x-14 gap-y-12 pb-20 lg:grid-cols-12 lg:pb-28", !own && "pt-20 lg:pt-28")}>
        <div className="lg:col-span-5">
          {!own && (
            <>
              <Kicker>Coverage</Kicker>
              <h2 className="display reveal mt-5 text-h2 text-white">
                From major cities <span className="text-gold-400">to regional markets</span>
              </h2>
            </>
          )}
          <ul className={cx("border-b border-white/12", !own && "mt-9")}>
            {coverage.map((c) => (
              <li key={c.network} className="grid grid-cols-[9rem_1fr] gap-x-4 border-t border-white/12 py-4 text-copy sm:grid-cols-[11rem_1fr]">
                <span className="font-semibold text-white">{networkById(c.network).name}</span>
                <span className="leading-snug text-white/65">{c.where}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-note text-white/60">Illustrative map. Hover or tap a city to see the networks available there.</p>
        </div>
        <div className={cx("reveal-fade lg:col-span-7", own && "max-lg:order-first")}>
          <MaharashtraMap tone="dark" id="c2-map" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Why Krish (bento) */

export function Why() {
  return (
    <section className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Why Krish"
          title={
            <>
              One partner. <span className="text-gold-400">Many touchpoints.</span>
            </>
          }
        >
          One team plans, installs, monitors and maintains your campaign — across every network we offer.
        </SectionHead>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {strengths.map((s, i) => {
            const lead = i === 0;
            return (
              <li
                key={s.title}
                className={cx(
                  "rounded-3xl reveal flex flex-col p-8 lg:p-10",
                  i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                  lead && "sm:col-span-2",
                  lead ? "bg-gold-400 text-brand-950" : i === 1 ? "bg-brand-700 text-white" : "bg-card text-white",
                )}
              >
                <div className="flex items-start justify-between">
                  <Icon name={s.icon} size={34} stroke={1.5} className={lead ? "text-brand-950" : "text-gold-400"} />
                  <span className={cx("label tabular-nums", lead ? "text-brand-950/60" : "text-white/60")}>0{i + 1}</span>
                </div>
                <h3 className={cx("display mt-10 text-title", i < 2 && "lg:text-h3")}>{s.title}</h3>
                <p className={cx("mt-3 max-w-[46ch] text-copy leading-relaxed", lead ? "text-brand-950/80" : "text-white/70")}>{s.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-note text-white/60">* {company.disclaimer}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Process */

export function Process() {
  return (
    <section className="border-t border-white/10 bg-panel">
      <div className="wrap py-20 lg:py-24">
        <SectionHead
          kicker="How it works"
          title={
            <>
              Brief to live <span className="text-gold-400">in four moves</span>
            </>
          }
        />
        <ol className="mt-12 grid gap-px overflow-clip rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="reveal bg-panel p-7 lg:p-8">
              <span className="display text-stat text-gold-400">{i + 1}</span>
              <h3 className="mt-5 text-title-s font-semibold text-white">{step.title}</h3>
              <p className="mt-2.5 text-copy leading-relaxed text-white/65">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function About() {
  return (
    <section id="about" className="border-t border-white/10">
      <div className="wrap grid gap-x-16 gap-y-14 py-20 *:min-w-0 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <Kicker>The company</Kicker>
          <h2 className="display reveal mt-5 text-h2 text-white">
            Built on experience. <span className="text-gold-400">Ready for scale.</span>
          </h2>
          <p className="mt-7 text-lead leading-relaxed text-white">{about.lead}</p>
          <p className="mt-4 text-copy leading-relaxed text-white/65">{about.body}</p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-clip rounded-3xl border border-white/10 bg-white/10">
            {about.facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end bg-night p-5 sm:px-6">
                <dt className="mt-2 text-note leading-snug text-white/55">{label}</dt>
                <dd className="display text-copy text-white sm:text-title-s xl:text-title">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            <a href={pageHref("about")} className="label inline-flex items-center gap-2 text-gold-400 hover:text-gold-300">
              More about us <Icon name="arrow-right" size={15} stroke={2.2} />
            </a>
            <a href={pageHref("team")} className="label inline-flex items-center gap-2 text-gold-400 hover:text-gold-300">
              Meet the team <Icon name="arrow-right" size={15} stroke={2.2} />
            </a>
          </p>
        </div>

        <div className="lg:col-span-6">
          <p className="label text-white/60">Krish Intratrade — business divisions</p>
          <ul className="mt-5 border-b border-white/12">
            {divisions.map((d, i) => (
              <li key={d.title} className="reveal grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-white/12 py-6">
                <span className={cx("label pt-1.5 tabular-nums", d.current ? "text-gold-400" : "text-white/55")}>0{i + 1}</span>
                <div>
                  <h3 className={cx("display flex flex-wrap items-center gap-x-3 gap-y-2 text-title", d.current ? "text-gold-400" : "text-white")}>
                    {d.title}
                    {d.current && <span className="label rounded-full bg-gold-400 px-2.5 py-1 text-brand-950">This website</span>}
                  </h3>
                  <p className="mt-2 text-copy leading-relaxed text-white/60">{d.items.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="label mt-9 text-white/60">Who we work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {sectors.map((s) => (
              <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-note text-white/80">
                {s}
              </li>
            ))}
          </ul>
        </div>
        {company.corporateSite && (
          <div className="reveal lg:col-span-12">
            <CorporateSite />
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function Faq({ own = false }: { own?: boolean }) {
  return (
    <section id="faq" className={cx(!own && "border-t border-white/10 bg-panel")}>
      <div className={cx("wrap grid gap-x-16 gap-y-10 pb-20 lg:grid-cols-12 lg:pb-28", !own && "pt-20 lg:pt-28")}>
        <div className="lg:col-span-4">
          {!own && (
            <>
              <Kicker>Before you book</Kicker>
              <h2 className="display reveal mb-6 mt-5 text-h2 text-white">
                Asked <span className="text-gold-400">often</span>
              </h2>
            </>
          )}
          <p className="text-copy leading-relaxed text-white/65">Need something that isn&rsquo;t covered here? Our sales team is one call or message away.</p>
          <div className="mt-6 space-y-3 text-copy font-semibold text-white">
            <a href={company.phoneHref} className="flex items-center gap-3 hover:text-gold-400">
              <Icon name="phone" size={17} className="text-gold-400" /> {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-gold-400">
              <Icon name="mail" size={17} className="shrink-0 text-gold-400" /> {company.email}
            </a>
          </div>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-t border-white/12 last:border-b" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 py-6 text-lead font-semibold text-white transition-colors hover:text-gold-400">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-gold-400 group-open:bg-gold-400 group-open:text-brand-950">
                  <Icon name="plus" size={16} stroke={2} />
                </span>
              </summary>
              <p className="max-w-[68ch] pb-7 pr-12 text-copy leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Contact / CTA (gold) */

export function Cta() {
  return (
    <GoldPanel id="contact" className="grid gap-x-12 gap-y-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-8">
        <Kicker dark>Start a campaign</Kicker>
        <h2 className="display reveal mt-6 text-h1">Let&rsquo;s put your brand in motion.</h2>
        <p className="mt-7 max-w-[34rem] text-lead leading-relaxed text-brand-950/80">
          Tell us where you want to be seen. We&rsquo;ll recommend the right media and send a quotation built for your campaign.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <QuoteButton className="label rounded-full inline-flex items-center gap-3 bg-brand-950 px-7 py-[1.15rem] text-white transition-colors hover:bg-brand-800">
            Request a quotation <Icon name="arrow-right" size={17} stroke={2.2} />
          </QuoteButton>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="label inline-flex items-center gap-2.5 rounded-full border-2 border-brand-950 px-7 py-[1.05rem] text-brand-950 transition-colors hover:bg-brand-950 hover:text-white"
          >
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
      </div>
      <dl className="self-end lg:col-span-4">
        {[
          ["Call", company.phoneDisplay, company.phoneHref],
          ["Email", company.email, `mailto:${company.email}`],
        ].map(([label, value, href]) => (
          <div key={label} className="border-t-2 border-brand-950/25 py-5">
            <dt className="label text-brand-950/60">{label}</dt>
            <dd className="mt-1.5 break-all text-title-s font-semibold leading-tight">
              <a href={href} className="hover:underline">
                {value}
              </a>
            </dd>
          </div>
        ))}
        <div className="border-t-2 border-brand-950/25 pt-5">
          <dt className="label text-brand-950/60">Visit</dt>
          <dd className="mt-1.5 text-copy font-medium leading-relaxed">Chh. Sambhajinagar · Nariman Point, Mumbai — by appointment</dd>
        </div>
      </dl>
    </GoldPanel>
  );
}

/* ------------------------------------------------------------------ Footer */

export function Footer() {
  return (
    // A white card like the header. On phones the space below keeps it clear of the quick contact bar.
    <footer className="px-3 pb-24 text-brand-950/80 sm:px-5 md:pb-5" style={{ "--focus": "var(--color-brand-600)" } as CSSProperties}>
      <div className="rounded-4xl bg-white lg:rounded-[calc(var(--radius-4xl)*1.25)]">
        <div className="mx-auto grid w-full max-w-[calc(var(--page)+3.5rem)] gap-x-12 gap-y-12 px-6 py-14 sm:px-7 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Logo className="h-14 w-auto" />
            <p className="display mt-7 text-title-s text-brand-600">{company.tagline}</p>
            <p className="mt-3 max-w-[34ch] text-copy leading-relaxed">Outdoor and transit advertising across Maharashtra, from {company.legalName}</p>
            <ul className="mt-6 flex gap-2.5">
              {(["linkedin", "instagram", "facebook"] as const).map((s) => {
                const link = company.socialLinks?.find((l) => l.name.toLowerCase() === s)?.url;
                if (!link) return null;
                return (
                  <li key={s}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s}
                      className="grid size-10 place-items-center rounded-full border border-brand-600/30 text-brand-600 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                    >
                      <Icon name={s} size={17} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Media network" className="lg:col-span-2">
            <p className="label text-brand-600">Media network</p>
            <ul className="mt-4 space-y-2.5 text-copy">
              {networks.map((n) => (
                <li key={n.id}>
                  <a href={pageHref("media-catalogue", n.id)} className="transition-colors hover:text-brand-600 hover:underline">
                    {n.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <p className="label text-brand-600">Company</p>
            <ul className="mt-4 space-y-2.5 text-copy">
              {[
                ["About KIPL", pageHref("about")],
                ["Our team", pageHref("team")],
                ["Careers", pageHref("careers")],
                ["Business divisions", null],
                ["What's available", pageHref("media-catalogue")],
                ["Coverage", pageHref("coverage-map")],
                ["Case studies", pageHref("case-studies")],
                ["FAQ", pageHref("faq")],
                ["Contact us", pageHref("contact")],
              ].map(([label, href]) => (
                <li key={label}>
                  {href ? (
                    <a href={href} className="transition-colors hover:text-brand-600 hover:underline">
                      {label}
                    </a>
                  ) : (
                    <SectionLink page="about" section="divisions" className="transition-colors hover:text-brand-600 hover:underline">
                      {label}
                    </SectionLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
            {company.offices.map((o) => (
              <address key={o.label} className="not-italic">
                <p className="label text-brand-600">{o.label}</p>
                <p className="mt-4 text-copy leading-relaxed">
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

        <div className="border-t border-brand-950/10">
          <div className="mx-auto flex w-full max-w-[calc(var(--page)+3.5rem)] flex-col gap-3 px-6 py-6 text-note sm:px-7 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {new Date().getFullYear()} {company.legalName} All rights reserved.
            </p>
            <p className="max-w-[60ch] lg:text-center">{company.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
