import type { ReactNode } from "react";
import { about, aboutPage, company, contactFaqs, contactPage, directionsLink, divisions, teamPage, whatsappLink } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img, Logo } from "@/components/shared/Img";
import { QuoteForm } from "@/components/shared/Quote";
import { Cta, Eyebrow, Process, SectionHead, Why } from "./sections";

/* ------------------------------------------------------------------ Shared pieces */

function Arcs({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={cx("pointer-events-none absolute", className)}>
      <circle cx="50" cy="50" r="49.6" stroke="currentColor" strokeWidth="0.12" />
      <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="0.12" />
      <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.12" />
    </svg>
  );
}

function PageHero({ crumb, label, title, lead, children }: { crumb: string; label: string; title: ReactNode; lead: string; children?: ReactNode }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink-200 bg-paper">
      <Arcs className="-right-56 -top-72 size-[56rem] text-gold-400/55 max-lg:hidden" />
      <div className="wrap relative grid items-end gap-x-14 gap-y-12 pb-16 pt-8 lg:grid-cols-12 lg:pb-24 lg:pt-12">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="rise text-[0.84rem] text-ink-500">
            <a href={pageHref(1)} className="hover:text-brand-700">
              Home
            </a>
            <span aria-hidden="true" className="mx-2.5 text-ink-300">
              /
            </span>
            <span aria-current="page" className="text-ink-900">
              {crumb}
            </span>
          </nav>
          <div className="rise mt-10">
            <Eyebrow>{label}</Eyebrow>
          </div>
          <h1 className="rise rise-1 mt-6 font-display text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.018em] text-ink-950">{title}</h1>
          <p className="rise rise-2 mt-7 max-w-[36rem] text-[1.12rem] leading-[1.65] text-ink-700">{lead}</p>
        </div>
        {children && <div className="rise rise-3 lg:col-span-5">{children}</div>}
      </div>
    </section>
  );
}

function FactsBand({ facts }: { facts: readonly (readonly [string, string])[] }) {
  return (
    <section aria-label="Key facts" className="bg-white">
      <div className="wrap py-14 lg:py-16">
        <dl className="grid grid-cols-2 gap-x-8 lg:grid-cols-4">
          {facts.map(([value, label]) => (
            <div key={label} className="reveal flex flex-col-reverse justify-end border-t border-ink-900 py-6">
              <dt className="mt-3 text-[0.95rem] leading-snug text-ink-600">{label}</dt>
              <dd className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-none text-brand-700">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const linkArrow = "group inline-flex items-center gap-2.5 font-semibold text-brand-700 hover:text-brand-900";

/* ------------------------------------------------------------------ About */

export function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        label="About us"
        title={
          <>
            Built on experience. <em className="text-brand-600">Ready for scale.</em>
          </>
        }
        lead={aboutPage.lead}
      >
        <div className="relative mx-auto max-w-[30rem] pb-[14%] lg:mr-0">
          <div className="overflow-hidden rounded-[4px] bg-ink-100">
            <Img name="csmt-building" alt="Chhatrapati Shivaji Maharaj Terminus in Mumbai" priority className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute -left-6 bottom-0 w-[58%] overflow-hidden rounded-[4px] border-[6px] border-paper bg-ink-100 shadow-[0_30px_60px_-30px_rgb(46_22_69/0.55)]">
            <Img name="msrtc-ghat-road" alt="An MSRTC bus on a ghat road" priority className="aspect-[3/2] w-full object-cover" />
          </div>
        </div>
      </PageHero>

      <FactsBand facts={about.facts} />

      {/* 01 · story */}
      <section className="bg-paper">
        <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow index="01">Our story</Eyebrow>
              <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.03] tracking-[-0.012em] text-ink-950">
                From public-sector projects to <em className="text-brand-600">Maharashtra&rsquo;s media.</em>
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-display text-[1.6rem] leading-[1.35] text-ink-900">{aboutPage.story[0]}</p>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-600">{aboutPage.story[1]}</p>
            <ol className="relative mt-12 border-l border-ink-300 pl-8">
              {aboutPage.milestones.map((m) => (
                <li key={m.title} className="reveal relative pb-10 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[2.37rem] top-1.5 size-3 rounded-full border-2 border-gold-500 bg-paper" />
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-gold-800">{m.when}</p>
                  <h3 className="mt-2 font-display text-[1.75rem] leading-tight text-ink-950">{m.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-[1rem] leading-relaxed text-ink-600">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 02 · values */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            index="02"
            label="What we stand for"
            title={
              <>
                Innovation, collaboration, <em className="text-brand-600">impact.</em>
              </>
            }
          >
            {company.tagline} Three ideas that guide how we plan, build and look after every campaign.
          </SectionHead>
          <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3 lg:mt-16">
            {aboutPage.values.map((v, i) => (
              <li key={v.title} className="reveal border-t border-ink-900 pt-6">
                <span className="font-display text-[3.4rem] leading-none text-brand-600">0{i + 1}</span>
                <h3 className="mt-5 font-display text-[1.9rem] leading-tight text-ink-950">{v.title}</h3>
                <p className="mt-2.5 text-[1rem] leading-relaxed text-ink-600">{v.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-col gap-4 border-t border-ink-200 pt-7 sm:flex-row sm:items-center sm:gap-8">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-ink-500">What powers it</p>
            <ul className="flex flex-wrap gap-2.5">
              {aboutPage.pillars.map((p) => (
                <li key={p} className="rounded-full border border-ink-200 bg-paper px-4 py-2 text-[0.9rem] font-medium text-ink-800">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 03 · divisions */}
      <section id="divisions" className="bg-paper">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            index="03"
            label="Business divisions"
            title={
              <>
                Four divisions. <em className="text-brand-600">One company.</em>
              </>
            }
          >
            Krish Outdoor Media draws on the people, systems and statewide reach of Krish Intratrade&rsquo;s other divisions.
          </SectionHead>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {divisions.map((d) => (
              <li
                key={d.title}
                className={cx(
                  "reveal flex flex-col rounded-[4px] border p-7",
                  d.current ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 bg-white text-ink-900",
                )}
              >
                <span className={cx("text-[0.7rem] font-bold uppercase tracking-[0.14em]", d.current ? "text-gold-300" : "text-ink-500")}>
                  {d.current ? "Krish Outdoor Media" : "Krish Intratrade"}
                </span>
                <h3 className="mt-3 font-display text-[1.7rem] leading-tight">{d.title}</h3>
                <ul className={cx("mt-4 space-y-2 text-[0.93rem] leading-snug", d.current ? "text-brand-100" : "text-ink-600")}>
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className={cx("mt-[0.55em] size-1 shrink-0 rounded-full", d.current ? "bg-gold-400" : "bg-brand-400")} />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Why index="04" />
      <Process index="05" />
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ Team */

function PortraitPlaceholder() {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[4px] bg-brand-50 sm:aspect-[4/5]">
      <Arcs className="-bottom-1/3 -right-1/3 size-[130%] text-brand-200" />
      <Logo variant="mark" className="relative w-[34%] opacity-25 grayscale" />
      <span className="absolute bottom-4 left-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-400">Photo to come</span>
    </div>
  );
}

export function TeamPage() {
  return (
    <>
      <PageHero
        crumb="Team"
        label="Our team"
        title={
          <>
            The people behind <em className="text-brand-600">every campaign.</em>
          </>
        }
        lead={teamPage.lead}
      >
        <div className="rounded-[4px] border-t-[3px] border-gold-400 bg-white p-7 shadow-[0_30px_60px_-34px_rgb(46_22_69/0.5)] sm:p-9">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-brand-600">How every campaign runs</p>
          <ol className="mt-6">
            {teamPage.workflow.map((step, i) => (
              <li key={step} className="flex items-baseline gap-5 border-b border-ink-200 py-3.5 last:border-b-0">
                <span className="font-display text-[1.5rem] leading-none text-gold-700">0{i + 1}</span>
                <span className="font-display text-[1.75rem] leading-none text-ink-950">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.92rem] leading-relaxed text-ink-600">
            One team handles all four stages, so a single partner is accountable for your campaign.
          </p>
        </div>
      </PageHero>

      <FactsBand facts={teamPage.facts} />

      {/* 01 · leadership */}
      <section className="bg-paper">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            index="01"
            label="Leadership"
            title={
              <>
                Led by people who <em className="text-brand-600">deliver.</em>
              </>
            }
          >
            The leadership team brings Krish Intratrade&rsquo;s experience in statewide projects to every media campaign.
          </SectionHead>
          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {teamPage.leaders.map((l) => (
              <li key={l.role} className="reveal">
                <PortraitPlaceholder />
                <p className="mt-5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-ink-500">Name to be confirmed</p>
                <h3 className="mt-1.5 font-display text-[1.7rem] leading-tight text-ink-950">{l.role}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-600">{l.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 border-t border-ink-200 pt-5 text-[0.84rem] text-ink-500">{teamPage.note}</p>
        </div>
      </section>

      {/* 02 · functions */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            index="02"
            label="How the team works"
            title={
              <>
                Five teams. <em className="text-brand-600">One campaign.</em>
              </>
            }
          >
            You deal with one point of contact, while these teams work together behind the scenes.
          </SectionHead>
          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {teamPage.functions.map((f, i) => (
              <li key={f.title} className="reveal border-t border-ink-900 pt-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Icon name={f.icon} size={22} stroke={1.5} />
                  </span>
                  <span className="font-display text-[1.6rem] leading-none text-ink-300">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-[1.75rem] leading-tight text-ink-950">{f.title}</h3>
                <p className="mt-2.5 text-[1rem] leading-relaxed text-ink-600">{f.text}</p>
              </li>
            ))}
            <li className="reveal flex flex-col justify-between rounded-[4px] bg-brand-950 p-7 text-white">
              <p className="font-display text-[1.75rem] leading-tight">
                One partner, <em className="text-gold-400">from plan to platform.</em>
              </p>
              <a href={pageHref(1, "contact")} className="group mt-8 inline-flex items-center gap-2.5 font-semibold text-gold-400 hover:text-gold-300">
                Talk to our team
                <Icon name="arrow-right" size={17} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 03 · careers */}
      <section className="bg-paper">
        <div className="wrap grid gap-x-16 gap-y-8 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Careers</Eyebrow>
            <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] leading-[1.03] tracking-[-0.012em] text-ink-950">
              Grow with <em className="text-brand-600">Krish.</em>
            </h2>
          </div>
          <div className="self-end lg:col-span-6 lg:col-start-7">
            <p className="text-[1.08rem] leading-relaxed text-ink-700">{teamPage.careers}</p>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent("Careers at Krish Outdoor Media")}`} className={cx(linkArrow, "mt-6 text-[1rem]")}>
              <span className="border-b border-gold-500 pb-0.5">Write to {company.email}</span>
              <Icon name="arrow-right" size={17} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ Contact */

export function ContactPage() {
  const channels = [
    { icon: "phone" as const, label: "Call the sales team", value: company.phoneDisplay, href: company.phoneHref, external: false },
    { icon: "whatsapp" as const, label: "Message on WhatsApp", value: "Chat with us", href: whatsappLink(), external: true },
    { icon: "mail" as const, label: "Email", value: company.email, href: `mailto:${company.email}`, external: false },
  ];
  return (
    <>
      <PageHero
        crumb="Contact"
        label="Contact"
        title={
          <>
            Let&rsquo;s put your brand <em className="text-brand-600">in motion.</em>
          </>
        }
        lead={contactPage.lead}
      />

      <section className="bg-white">
        <div className="wrap grid gap-x-14 gap-y-14 py-16 lg:grid-cols-12 lg:py-24">
          <div className="rounded-[6px] border border-ink-200 bg-paper p-6 sm:p-10 lg:col-span-7">
            <Eyebrow>Request a quotation</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.05] text-ink-950">Tell us about your campaign</h2>
            <QuoteForm className="mt-8" />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-ink-500">Talk to us</p>
            <ul className="mt-4 border-b border-ink-200">
              {channels.map((c) => (
                <li key={c.label} className="border-t border-ink-200">
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-5 py-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={c.icon} size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.8rem] text-ink-500">{c.label}</span>
                      <span className="block break-all font-display text-[1.5rem] leading-tight text-ink-950 group-hover:text-brand-700">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-12 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-ink-500">Visit us · by appointment</p>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {company.offices.map((o) => (
                <address key={o.label} className="not-italic">
                  <p className="font-display text-[1.45rem] leading-tight text-ink-950">{o.label}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-700">
                    {o.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <a href={directionsLink(o.lines)} target="_blank" rel="noopener noreferrer" className={cx(linkArrow, "mt-3 text-[0.92rem]")}>
                    <span className="border-b border-gold-500 pb-0.5">Get directions</span>
                    <Icon name="arrow-up-right" size={15} />
                  </a>
                </address>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap py-20 lg:py-24">
          <SectionHead
            label="What happens next"
            title={
              <>
                From enquiry to <em className="text-brand-600">quotation.</em>
              </>
            }
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {contactPage.next.map((step, i) => (
              <li key={step.title} className="reveal border-t border-ink-900 pt-6">
                <span className="font-display text-[3.4rem] leading-none text-brand-600">{i + 1}</span>
                <h3 className="mt-5 text-[1.12rem] font-semibold text-ink-950">{step.title}</h3>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <Eyebrow>Before you book</Eyebrow>
            <h2 className="reveal mt-5 font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.03] text-ink-950">Good to know.</h2>
            <a href={pageHref(1, "", "faq")} className={cx(linkArrow, "mt-6 text-[0.95rem]")}>
              <span className="border-b border-gold-500 pb-0.5">All questions</span>
              <Icon name="arrow-right" size={16} />
            </a>
          </div>
          <div className="lg:col-span-8">
            {contactFaqs.map((f) => (
              <details key={f.q} className="group border-t border-ink-200 last:border-b">
                <summary className="flex items-center justify-between gap-6 py-6 text-[1.12rem] font-semibold text-ink-950 transition-colors hover:text-brand-700">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink-300 text-ink-700 transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-brand-600 group-open:bg-brand-600 group-open:text-white">
                    <Icon name="plus" size={16} stroke={1.8} />
                  </span>
                </summary>
                <p className="max-w-[68ch] pb-7 pr-12 text-[1rem] leading-relaxed text-ink-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
