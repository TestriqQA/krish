import type { ReactNode } from "react";
import { about, aboutPage, company, contactPage, directionsLink, divisions, strengths, teamPage, whatsappLink } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";
import { QuoteSection } from "./PlanFlow";
import { Faq } from "./sections";
import { btnGhost, btnPrimary, card, monoLabel, sectionTitle } from "./ui";

/* ------------------------------------------------------------------ Shared pieces */

function PageHero({ crumb, label, title, lead, children }: { crumb: string; label: string; title: ReactNode; lead: string; children?: ReactNode }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgb(105_51_145/0.16)_1px,transparent_0)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-brand-200/50 blur-[110px]" />
      <div className="wrap relative grid items-end gap-x-12 gap-y-10 pb-14 pt-8 lg:grid-cols-12 lg:pb-20 lg:pt-12">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="rise font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-500">
            <a href={pageHref(3)} className="hover:text-brand-700">
              Home
            </a>
            <span aria-hidden="true" className="mx-2 text-ink-300">
              /
            </span>
            <span aria-current="page" className="text-ink-900">
              {crumb}
            </span>
          </nav>
          <p className="rise mt-8 inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-brand-700">
            <span className="size-1.5 rounded-full bg-gold-500" />
            {label}
          </p>
          <h1 className="rise rise-1 mt-6 text-[clamp(2.5rem,5.3vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-950">{title}</h1>
          <p className="rise rise-2 mt-6 max-w-[36rem] text-[1.1rem] leading-relaxed text-ink-600">{lead}</p>
        </div>
        {children && <div className="rise rise-3 lg:col-span-5">{children}</div>}
      </div>
    </section>
  );
}

function FactsCard({ facts, title }: { facts: readonly (readonly [string, string])[]; title: string }) {
  return (
    <div className={cx(card, "p-5 sm:p-6")}>
      <p className={monoLabel}>{title}</p>
      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200">
        {facts.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-white p-4">
            <dt className="mt-1.5 text-[0.82rem] leading-snug text-ink-600">{label}</dt>
            <dd
              className={cx(
                "font-mono font-semibold leading-none tracking-[-0.04em] text-brand-700",
                value.length > 4 ? "text-[1.2rem] sm:text-[1.45rem]" : "text-[1.7rem]",
              )}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Head({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <div>
        <p className={monoLabel}>{label}</p>
        <h2 className={cx(sectionTitle, "mt-3")}>{title}</h2>
      </div>
      {children && <p className="max-w-[26rem] text-[1rem] leading-relaxed text-ink-600">{children}</p>}
    </div>
  );
}

function CtaCard() {
  return (
    <section className="border-t border-ink-200">
      <div className="wrap py-16 lg:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-brand-950 p-8 text-white sm:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-brand-600/50 blur-[90px]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={cx(monoLabel, "text-gold-400")}>Ready when you are</p>
              <h2 className="mt-3 max-w-[30rem] text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Plan your campaign across Maharashtra.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={pageHref(3, "", "top")}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[0.95rem] font-semibold text-ink-950 transition-colors hover:bg-gold-300"
              >
                Open the planner <Icon name="arrow-right" size={17} stroke={2} />
              </a>
              <QuoteButton className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
                Get a quote
              </QuoteButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        label="About Krish Intratrade"
        title={
          <>
            Built on experience. <span className="text-brand-600">Ready for scale.</span>
          </>
        }
        lead={aboutPage.lead}
      >
        <FactsCard title="At a glance" facts={about.facts} />
      </PageHero>

      {/* story + milestones */}
      <section>
        <div className="wrap grid gap-5 py-16 lg:grid-cols-12 lg:py-24">
          <div className={cx(card, "p-7 lg:col-span-7 lg:p-10")}>
            <p className={monoLabel}>Our story</p>
            <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-950">
              From public-sector projects to Maharashtra&rsquo;s media.
            </h2>
            <p className="mt-5 text-[1.06rem] leading-relaxed text-ink-800">{aboutPage.story[0]}</p>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-600">{aboutPage.story[1]}</p>
          </div>
          <div className={cx(card, "p-7 lg:col-span-5 lg:p-10")}>
            <p className={monoLabel}>Milestones</p>
            <ol className="mt-6">
              {aboutPage.milestones.map((m, i) => (
                <li key={m.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 pb-7 last:pb-0">
                  {i < aboutPage.milestones.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[1.07rem] top-9 h-[calc(100%-2.25rem)] w-px bg-ink-200" />
                  )}
                  <span className="grid size-9 place-items-center rounded-full border border-brand-200 bg-brand-50 text-brand-700">
                    <span className="size-2 rounded-full bg-gold-500" />
                  </span>
                  <div className="pt-0.5">
                    <p className={cx(monoLabel, "text-brand-700")}>{m.when}</p>
                    <h3 className="mt-1 text-[1.05rem] font-semibold text-ink-950">{m.title}</h3>
                    <p className="mt-1.5 text-[0.94rem] leading-relaxed text-ink-600">{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="border-t border-ink-200 bg-white">
        <div className="wrap py-16 lg:py-24">
          <Head label="What we stand for" title="Innovation, collaboration, impact.">
            Three ideas behind how we plan, build and look after every campaign.
          </Head>
          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {aboutPage.values.map((v, i) => (
              <li key={v.title} className={cx(card, "p-7")}>
                <p className="font-mono text-[0.82rem] font-semibold text-brand-600">0{i + 1}</p>
                <h3 className="mt-6 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink-950">{v.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-600">{v.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className={cx(monoLabel, "mr-2")}>What powers it</span>
            {aboutPage.pillars.map((p) => (
              <span key={p} className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-[0.86rem] text-ink-700">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* divisions */}
      <section id="divisions" className="border-t border-ink-200">
        <div className="wrap py-16 lg:py-24">
          <Head label="Business divisions" title="Four divisions, one company.">
            Krish Outdoor Media draws on the people, systems and statewide reach of Krish Intratrade&rsquo;s other divisions.
          </Head>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((d) => (
              <li key={d.title} className={cx(card, "p-6", d.current && "border-brand-300 bg-brand-50 shadow-[0_0_0_3px_var(--color-brand-100)]")}>
                <p className="flex flex-wrap items-center gap-2">
                  <span className={cx("text-[1.05rem] font-semibold", d.current ? "text-brand-700" : "text-ink-950")}>{d.title}</span>
                  {d.current && (
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-gold-400 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-brand-950">
                      You are here
                    </span>
                  )}
                </p>
                <ul className="mt-4 space-y-2 text-[0.9rem] leading-snug text-ink-600">
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Icon name="check" size={15} stroke={2.2} className="mt-0.5 shrink-0 text-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* why */}
      <section className="border-t border-ink-200 bg-white">
        <div className="wrap py-16 lg:py-24">
          <Head label="Why plan with Krish" title="One partner. Multiple media. Maharashtra-wide." />
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <li key={s.title} className={cx(card, "grid grid-cols-[1.75rem_1fr] gap-x-3 p-6")}>
                <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-brand-600 text-white">
                  <Icon name="check" size={14} stroke={2.8} />
                </span>
                <div>
                  <h3 className="text-[1.02rem] font-semibold text-ink-950">{s.title}</h3>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.8rem] text-ink-500">* {company.disclaimer}</p>
        </div>
      </section>

      <CtaCard />
    </>
  );
}

/* ------------------------------------------------------------------ Team */

export function TeamPage() {
  return (
    <>
      <PageHero
        crumb="Team"
        label="Our team"
        title={
          <>
            The people behind <span className="text-brand-600">every campaign.</span>
          </>
        }
        lead={teamPage.lead}
      >
        <FactsCard title="The team in numbers" facts={teamPage.facts} />
      </PageHero>

      {/* workflow */}
      <section>
        <div className="wrap py-16 lg:py-20">
          <div className={cx(card, "p-6 sm:p-8")}>
            <p className={monoLabel}>How every campaign runs</p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {teamPage.workflow.map((step, i) => (
                <li key={step} className="relative flex items-center gap-3 rounded-xl border border-ink-200 bg-ink-50 px-4 py-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 font-mono text-[0.8rem] font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[1.02rem] font-semibold text-ink-950">{step}</span>
                  {i < teamPage.workflow.length - 1 && (
                    <Icon
                      name="arrow-right"
                      size={18}
                      className="absolute -right-[0.95rem] top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white text-brand-400 lg:block"
                    />
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[0.95rem] text-ink-600">One team handles all four stages, so one partner is accountable for your campaign.</p>
          </div>
        </div>
      </section>

      {/* leadership */}
      <section className="border-t border-ink-200 bg-white">
        <div className="wrap py-16 lg:py-24">
          <Head label="Leadership" title="Led by people who deliver.">
            {teamPage.note}
          </Head>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamPage.leaders.map((l) => (
              <li key={l.role} className={cx(card, "p-6")}>
                <div className="flex items-start justify-between">
                  <span className="grid size-16 place-items-center rounded-full border border-brand-200 bg-brand-50">
                    <Logo variant="mark" className="w-7 opacity-40 grayscale" />
                  </span>
                  <span className="rounded-full border border-dashed border-ink-300 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-ink-500">
                    Placeholder
                  </span>
                </div>
                <h3 className="mt-5 text-[1.15rem] font-semibold tracking-[-0.015em] text-ink-950">{l.role}</h3>
                <p className={cx(monoLabel, "mt-1 normal-case tracking-normal")}>Name to be confirmed</p>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-600">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* functions */}
      <section className="border-t border-ink-200">
        <div className="wrap py-16 lg:py-24">
          <Head label="Who does what" title="Five teams, one campaign.">
            You deal with one point of contact, while these teams work together behind the scenes.
          </Head>
          <div className={cx(card, "mt-9 overflow-hidden")}>
            <ul className="divide-y divide-ink-100">
              {teamPage.functions.map((f) => (
                <li
                  key={f.title}
                  className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1 px-5 py-5 sm:px-7 md:grid-cols-[auto_minmax(0,16rem)_1fr] md:items-center md:gap-x-8"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={f.icon} size={19} />
                  </span>
                  <h3 className="text-[1.02rem] font-semibold text-ink-950">{f.title}</h3>
                  <p className="col-start-2 text-[0.95rem] leading-relaxed text-ink-600 md:col-start-auto">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* careers */}
      <section className="border-t border-ink-200 bg-white">
        <div className="wrap py-16 lg:py-20">
          <div className={cx(card, "grid gap-6 p-7 sm:p-10 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-5">
              <p className={monoLabel}>Careers</p>
              <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-950">Grow with Krish.</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[1rem] leading-relaxed text-ink-700">{teamPage.careers}</p>
              <a href={`mailto:${company.email}?subject=${encodeURIComponent("Careers at Krish Outdoor Media")}`} className={cx(btnGhost, "mt-5")}>
                <Icon name="mail" size={17} className="text-brand-600" /> Write to us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaCard />
    </>
  );
}

/* ------------------------------------------------------------------ Contact */

export function ContactPage() {
  const channels = [
    { icon: "phone" as const, label: "Call", value: company.phoneDisplay, href: company.phoneHref, external: false },
    { icon: "whatsapp" as const, label: "WhatsApp", value: "Chat with us", href: whatsappLink(), external: true },
    { icon: "mail" as const, label: "Email", value: company.email, href: `mailto:${company.email}`, external: false },
  ];
  return (
    <>
      <PageHero
        crumb="Contact"
        label="Contact"
        title={
          <>
            Talk to our <span className="text-brand-600">sales team.</span>
          </>
        }
        lead={contactPage.lead}
      >
        <ul className="grid gap-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cx(card, "group flex items-center gap-4 p-4 transition-colors hover:border-brand-300")}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                  <Icon name={c.icon} size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cx(monoLabel, "block")}>{c.label}</span>
                  <span className="mt-0.5 block break-all text-[1.02rem] font-semibold text-ink-950 group-hover:text-brand-700">{c.value}</span>
                </span>
                <Icon name="arrow-up-right" size={17} className="shrink-0 text-ink-400 group-hover:text-brand-600" />
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <QuoteSection showChannels={false} />

      {/* offices + next steps */}
      <section className="border-t border-ink-200">
        <div className="wrap grid gap-5 py-16 lg:grid-cols-12 lg:py-24">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:self-start">
            {company.offices.map((o) => (
              <address key={o.label} className={cx(card, "flex flex-col p-6 not-italic")}>
                <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name="pin" size={19} />
                </span>
                <p className={cx(monoLabel, "mt-5")}>{o.label} · by appointment</p>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-800">
                  {o.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <a
                  href={directionsLink(o.lines)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cx(btnGhost, "mt-5 self-start px-4 py-2.5 text-[0.88rem]")}
                >
                  Get directions <Icon name="arrow-up-right" size={15} />
                </a>
              </address>
            ))}
          </div>
          <div className={cx(card, "p-6 sm:p-8 lg:col-span-5")}>
            <p className={monoLabel}>What happens next</p>
            <ol className="mt-6">
              {contactPage.next.map((s, i) => (
                <li key={s.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 pb-6 last:pb-0">
                  {i < contactPage.next.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[1.07rem] top-9 h-[calc(100%-2.25rem)] w-px bg-ink-200" />
                  )}
                  <span className="grid size-9 place-items-center rounded-full border border-brand-200 bg-brand-50 font-mono text-[0.86rem] font-semibold text-brand-700">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[1.02rem] font-semibold text-ink-950">{s.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href={pageHref(3, "", "formats")} className={cx(btnPrimary, "mt-7")}>
              Browse the media catalogue <Icon name="arrow-right" size={17} stroke={2} />
            </a>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
