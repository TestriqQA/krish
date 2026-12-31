import type { ReactNode } from "react";
import {
  about,
  aboutPage,
  company,
  contactFaqs,
  contactPage,
  directionsLink,
  divisions,
  leadership,
  publicWork,
  teamMembers,
  teamPage,
  whatsappLink,
} from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteForm } from "@/components/shared/Quote";
import { CampaignOrbit } from "./CampaignOrbit";
import { CorporateSite } from "./CorporateSite";
import { LeadershipCarousel, Portrait, TeamCards } from "./people";
import { RollingNumber } from "./RollingNumber";
import { ComingSoon, Cta, GoldPanel, Kicker, SectionHead } from "./sections";
import { TeamLife } from "./stories";

/* ------------------------------------------------------------------ Shared pieces */

type PageHeroProps = {
  /** A page between the homepage and this one, for the breadcrumb. */
  parent?: { label: string; href: string };
  crumb: string;
  label: string;
  title: ReactNode;
  lead: string;
  /** Buttons under the introduction. */
  actions?: ReactNode;
  children?: ReactNode;
  /** On phones and tablets, show the picture or animation right under the breadcrumb, above the heading. On wide screens it is as tall as the text. */
  mediaFirst?: boolean;
};

export function PageHero({ parent, crumb, label, title, lead, actions, children, mediaFirst = false }: PageHeroProps) {
  const slash = (
    <span aria-hidden="true" className="mx-2.5 text-white/30">
      /
    </span>
  );
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[18%] -top-[45%] size-[62rem] rounded-full bg-brand-600/35 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night to-transparent" />
      </div>
      <div className={cx("wrap relative grid items-end gap-x-12 gap-y-12 pb-16 pt-6 lg:grid-cols-12 lg:pb-24 lg:pt-10", mediaFirst && "max-lg:gap-y-10")}>
        {/* With mediaFirst, below lg this column dissolves into the grid, so the breadcrumb, the picture and the text can be reordered. */}
        {/* The text starts right under the header, also beside a taller picture. */}
        <div className={cx("lg:col-span-7 lg:self-start", mediaFirst && "max-lg:contents")}>
          <nav aria-label="Breadcrumb" className="label rise text-white/60">
            <a href={pageHref()} className="hover:text-gold-400">
              Home
            </a>
            {slash}
            {parent && (
              <>
                <a href={parent.href} className="hover:text-gold-400">
                  {parent.label}
                </a>
                {slash}
              </>
            )}
            <span aria-current="page" className="text-white">
              {crumb}
            </span>
          </nav>
          <div className={cx(mediaFirst && "max-lg:order-last")}>
            <div className={cx("rise", mediaFirst ? "lg:mt-10" : "mt-10")}>
              <Kicker>{label}</Kicker>
            </div>
            <h1 className="display rise rise-1 mt-6 text-h1 text-white">{title}</h1>
            <p className="rise rise-2 mt-7 max-w-[34rem] text-lead leading-relaxed text-white/75">{lead}</p>
            {actions && <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">{actions}</div>}
          </div>
        </div>
        {children && <div className={cx("rise rise-3 lg:col-span-5", mediaFirst && "lg:relative lg:self-stretch")}>{children}</div>}
      </div>
    </section>
  );
}

export function FactsBand({ facts }: { facts: readonly (readonly [string, string])[] }) {
  return (
    <GoldPanel aria-label="Key facts" className="py-12 lg:py-16">
      <dl className={cx("grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8", facts.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {facts.map(([value, label], i) => (
          <div key={label} className="reveal flex flex-col-reverse justify-end">
            <dt className="label mt-3 leading-snug text-brand-950 max-sm:tracking-[0.01em]!">{label}</dt>
            <dd className="display flex h-[0.9em] items-end text-stat">
              {/* long words ("Statewide") are set smaller but share the numbers' baseline */}
              <span className={value.length > 4 ? "text-[0.55em]" : undefined}>
                <RollingNumber value={value} delay={i * 140} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </GoldPanel>
  );
}

/** A vertical route line with gold stops, as used for milestones and next steps. */
function Route({ stops }: { stops: readonly { tag: string; title: string; text: string }[] }) {
  return (
    <ol className="relative">
      <span
        aria-hidden="true"
        className="absolute left-[0.7rem] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold-400 via-gold-400/60 to-gold-400/10"
      />
      {stops.map((s) => (
        <li key={s.title} className="reveal relative pb-10 pl-12 last:pb-0">
          <span aria-hidden="true" className="absolute left-0 top-0.5 grid size-[1.45rem] place-items-center rounded-full border-2 border-gold-400 bg-night">
            <span className="size-1.5 rounded-full bg-gold-400" />
          </span>
          <p className="label text-white/60">{s.tag}</p>
          <h3 className="display mt-2.5 text-title-s text-white">{s.title}</h3>
          <p className="mt-2 max-w-[52ch] text-copy leading-relaxed text-white/70">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export const goldLink = "label inline-flex items-center gap-2.5 text-gold-400 transition-colors hover:text-gold-300";

/* ------------------------------------------------------------------ About */

export function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        label="About us"
        title={
          <>
            Built on experience. <span className="text-gold-400">Ready for scale.</span>
          </>
        }
        lead={aboutPage.lead}
      >
        <figure className="rounded-4xl relative overflow-hidden bg-brand-900">
          <Img name={aboutPage.image} alt={aboutPage.imageAlt} priority className="aspect-[4/3] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6">
            <p className="label text-gold-400">{company.tagline}</p>
          </figcaption>
        </figure>
      </PageHero>

      <FactsBand facts={about.facts} />

      {/* story */}
      <section>
        <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-6">
            <Kicker>Our story</Kicker>
            <h2 className="display reveal mt-5 text-h2 text-white">
              From public projects <span className="text-gold-400">to public spaces</span>
            </h2>
            <p className="mt-8 text-lead leading-relaxed text-white">{aboutPage.story[0]}</p>
            <p className="mt-5 text-copy leading-relaxed text-white/70">{aboutPage.story[1]}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
            <div className="rounded-3xl border border-white/12 bg-panel p-7 sm:p-9">
              <p className="label text-white/60">Milestones</p>
              <div className="mt-7">
                <Route stops={aboutPage.milestones.map((m) => ({ tag: m.when, title: m.title, text: m.text }))} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="border-t border-white/10 bg-panel">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            kicker="What we stand for"
            title={
              <>
                Three ideas <span className="text-gold-400">we work by</span>
              </>
            }
          >
            Innovation, collaboration and impact: behind how we plan, build and look after every campaign.
          </SectionHead>
          <ul className="mt-12 grid gap-3 lg:mt-14 lg:grid-cols-3">
            {aboutPage.values.map((v, i) => (
              <li key={v.title} className={cx("rounded-3xl reveal flex flex-col p-8 lg:p-10", i === 0 ? "bg-gold-400 text-brand-950" : "bg-raised text-white")}>
                <span className={cx("label tabular-nums", i === 0 ? "text-brand-950/60" : "text-white/55")}>0{i + 1}</span>
                <h3 className="display mt-10 text-title lg:text-title-s xl:text-title">{v.title}</h3>
                <p className={cx("mt-3 text-copy leading-relaxed", i === 0 ? "text-brand-950/80" : "text-white/70")}>{v.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2">
            {aboutPage.pillars.map((p) => (
              <li key={p} className="label rounded-full border border-white/15 px-5 py-3 text-white/80">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* divisions */}
      <section id="divisions" className="border-t border-white/10">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            kicker="Business divisions"
            title={
              <>
                Four divisions. <span className="text-gold-400">One company.</span>
              </>
            }
          >
            Krish Outdoor Media draws on the people, systems and statewide reach of Krish Intratrade&rsquo;s other divisions.
          </SectionHead>
          <ul className="mt-12 grid gap-px overflow-clip rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
            {divisions.map((d, i) => (
              <li key={d.title} className={cx("reveal flex flex-col p-7 lg:p-8", d.current ? "bg-brand-700" : "bg-night")}>
                <span className={cx("label tabular-nums", d.current ? "text-gold-400" : "text-white/55")}>0{i + 1}</span>
                <h3 className={cx("display mt-6 text-title-s", d.current ? "text-gold-400" : "text-white")}>{d.title}</h3>
                <ul className="mt-4 space-y-2 text-copy leading-snug text-white/70">
                  {d.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {d.current && <span className="label mt-6 self-start rounded-full bg-gold-400 px-2.5 py-1 text-brand-950">This website</span>}
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-x-12 gap-y-8 lg:mt-20 lg:grid-cols-12">
            <h3 className="display text-h3 text-white lg:col-span-4">
              Proven in <span className="text-gold-400">public projects</span>
            </h3>
            <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-8">
              {publicWork.map((w) => (
                <div key={w.label} className="reveal flex flex-col-reverse justify-end border-t-2 border-gold-400/60 pt-5">
                  <dt className="mt-3 max-w-[26ch] text-copy leading-snug text-white/75">{w.label}</dt>
                  <dd className="display text-stat text-gold-400">{w.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {company.corporateSite && (
            <div className="reveal mt-14 lg:mt-16">
              <CorporateSite />
            </div>
          )}
        </div>
      </section>

      <Cta />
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
            The people behind <span className="text-gold-400">every campaign.</span>
          </>
        }
        lead={teamPage.lead}
        actions={
          // explains the drawing beside it
          <div className="border-l-2 border-gold-400 pl-5">
            <p className="label text-white">How every campaign runs</p>
            <p className="mt-2 max-w-[31rem] text-copy leading-relaxed text-white/70">
              One team handles all four stages, so one partner is accountable for your campaign.
            </p>
          </div>
        }
      >
        <CampaignOrbit />
      </PageHero>

      <FactsBand facts={teamPage.facts} />

      {/* leadership and team, once there are people in the CMS */}
      {leadership.length + teamMembers.length === 0 && (
        <section>
          <div className="wrap py-20 lg:py-28">
            <SectionHead
              kicker="Leadership and team"
              title={
                <>
                  Meet <span className="text-gold-400">our people</span>
                </>
              }
            >
              The leaders and the team who plan, install and look after every campaign.
            </SectionHead>
            <div className="mt-12 lg:mt-14">
              <ComingSoon
                title="Profiles coming soon"
                text="We are preparing the photographs, names and roles of our leadership and team."
                picture={
                  <span aria-hidden="true" className="flex shrink-0 -space-x-6">
                    {["a", "b", "c"].map((name) => (
                      <Portrait key={name} person={{ name }} className="size-24 ring-4 ring-card sm:size-28" />
                    ))}
                  </span>
                }
              />
            </div>
          </div>
        </section>
      )}
      {leadership.length > 0 && (
        <section>
          <div className="wrap pb-8 pt-20 lg:pb-10 lg:pt-28">
            <SectionHead
              kicker="Leadership"
              title={
                <>
                  Led by people <span className="text-gold-400">who deliver</span>
                </>
              }
            >
              The leadership team brings Krish Intratrade&rsquo;s experience in statewide projects to every media campaign.
            </SectionHead>
          </div>
          <LeadershipCarousel />
          <div className="pb-12 lg:pb-16" />
        </section>
      )}
      {teamMembers.length > 0 && (
        <section>
          <div className="wrap pb-20 pt-12 lg:pb-28 lg:pt-16">
            <h2 id="wider-team" className="display text-center text-h3 text-white">
              The <span className="text-gold-400">wider team</span>
            </h2>
            <div className="mt-10">
              <TeamCards />
            </div>
          </div>
        </section>
      )}

      {/* functions */}
      <section className="border-t border-white/10 bg-panel">
        <div className="wrap py-20 lg:py-28">
          <SectionHead
            kicker="How the team works"
            title={
              <>
                Five teams. <span className="text-gold-400">One campaign.</span>
              </>
            }
          >
            You deal with one point of contact, while these teams work together behind the scenes.
          </SectionHead>
          <ul className="mt-12 rounded-3xl border border-white/12 bg-night lg:mt-14">
            {teamPage.functions.map((f, i) => (
              <li
                key={f.title}
                className="reveal grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 border-b border-white/[0.08] px-5 py-6 last:border-b-0 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.6fr)_auto] lg:items-center lg:gap-x-8"
              >
                <span className="grid size-11 place-items-center rounded-full border border-gold-400/60 text-gold-400">
                  <Icon name={f.icon} size={19} stroke={1.7} />
                </span>
                <h3 className="text-title-s font-semibold text-white">{f.title}</h3>
                <p className="col-start-2 text-copy leading-relaxed text-white/70 lg:col-start-auto">{f.text}</p>
                <span className="label hidden tabular-nums text-white/40 lg:block">0{i + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TeamLife />

      {/* careers */}
      <section className="border-t border-white/10">
        <div className="wrap py-20 lg:py-24">
          <div className="rounded-4xl grid gap-x-12 gap-y-6 border border-gold-400/40 bg-card p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Kicker>Careers</Kicker>
              <h2 className="display reveal mt-5 text-h2 text-white">
                Grow <span className="text-gold-400">with Krish</span>
              </h2>
            </div>
            <div className="self-end lg:col-span-6 lg:col-start-7">
              <p className="text-copy leading-relaxed text-white/75">{teamPage.careers}</p>
              <a href={pageHref("careers")} className={cx(goldLink, "mt-6")}>
                See careers <Icon name="arrow-right" size={16} stroke={2.2} />
              </a>
            </div>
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
            Let&rsquo;s put your brand <span className="text-gold-400">in motion.</span>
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
                className="rounded-2xl group flex items-center gap-4 bg-card p-5 transition-colors hover:bg-brand-800"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                  <Icon name={c.icon} size={19} />
                </span>
                <span className="min-w-0">
                  <span className="label block text-white/55">{c.label}</span>
                  <span className="mt-1 block break-all text-copy font-semibold text-white xl:text-title-s group-hover:text-gold-400">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="border-t border-white/10 bg-panel">
        <div className="wrap grid gap-x-14 gap-y-14 py-16 lg:grid-cols-12 lg:py-24">
          <div className="rounded-3xl border border-white/12 bg-night p-6 sm:p-10 lg:col-span-7">
            <Kicker>Request a quotation</Kicker>
            <h2 className="display mt-5 text-h3 text-white">Tell us about your campaign</h2>
            <QuoteForm className="mt-8" />
          </div>

          <div className="lg:col-span-5">
            <p className="label text-white/60">Visit us · by appointment</p>
            <div className="mt-5 grid gap-3">
              {company.offices.map((o, i) => (
                <address key={o.label} className="rounded-3xl not-italic border border-white/12 bg-night p-7">
                  <p className="label tabular-nums text-gold-400">0{i + 1}</p>
                  <p className="display mt-3 text-title text-white">{o.label}</p>
                  <p className="mt-3 text-copy leading-relaxed text-white/75">
                    {o.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <a href={directionsLink(o.lines)} target="_blank" rel="noopener noreferrer" className={cx(goldLink, "mt-5")}>
                    Get directions <Icon name="arrow-up-right" size={15} stroke={2.2} />
                  </a>
                </address>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <Kicker>What happens next</Kicker>
            <h2 className="display reveal mt-5 text-h2 text-white">
              From enquiry <span className="text-gold-400">to quotation</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Route stops={contactPage.next.map((s, i) => ({ tag: `Step 0${i + 1}`, title: s.title, text: s.text }))} />
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-panel">
        <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <Kicker>Before you book</Kicker>
            <h2 className="display reveal mt-5 text-h2 text-white">
              Good <span className="text-gold-400">to know</span>
            </h2>
            <a href={pageHref("faq")} className={cx(goldLink, "mt-6")}>
              All questions <Icon name="arrow-right" size={15} stroke={2.2} />
            </a>
          </div>
          <div className="lg:col-span-8">
            {contactFaqs.map((f) => (
              <details key={f.q} className="group border-t border-white/12 last:border-b">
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
    </>
  );
}
