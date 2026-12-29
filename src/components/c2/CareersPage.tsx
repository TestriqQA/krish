import type { CSSProperties } from "react";
import { aboutPage, careersPage, company, directionsLink, employeeStories, storiesAreSamples, storySlots, teamLife } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { ApplySection, CareersProvider, CareersWall, Openings, Teams } from "./careers";
import { LifeCover } from "./LifePage";
import { goldLink, PageHero } from "./pages";
import { Portrait } from "./people";
import { PlaceholderTag } from "./PlaceholderTag";
import { GoldPanel, Kicker, primaryBtn, SectionHead } from "./sections";
import { lifeHref } from "./stories";

export function CareersPage() {
  return (
    <CareersProvider>
      <PageHero
        crumb="Careers"
        label="Careers"
        mediaFirst
        title={
          <>
            Grow <span className="text-gold-400">with Krish</span>
          </>
        }
        lead={careersPage.lead}
        actions={
          <>
            <a href="#openings" className={primaryBtn}>
              See openings <Icon name="arrow-down" size={17} stroke={2.2} />
            </a>
            <a href="#apply" className={goldLink}>
              Send your CV <Icon name="arrow-right" size={16} stroke={2.2} />
            </a>
          </>
        }
      >
        <CareersWall />
      </PageHero>

      <Teams />
      <Openings />
      <Culture />
      <Day />
      <Growth />
      <Hiring />
      <ApplySection />
      <Questions />
    </CareersProvider>
  );
}

/* ------------------------------------------------------------------ Culture and employee stories */

function Culture() {
  return (
    <section id="culture" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker>Our culture</Kicker>
            <h2 className="display reveal mt-5 text-h2 text-white">
              Three ideas <span className="text-gold-400">we work by</span>
            </h2>
            <dl className="mt-9">
              {aboutPage.values.map((v) => (
                <div key={v.title} className="border-t border-white/12 py-5">
                  <dt className="text-title-s font-semibold text-white">{v.title}</dt>
                  <dd className="mt-1.5 text-copy leading-relaxed text-white/70">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:pb-10">
            {teamLife.items.map((item, i) => (
              <li key={item.slug} className={cx("reveal", i % 2 === 1 && "lg:-mb-10 lg:mt-10")}>
                <a href={lifeHref(item)} className="group relative block h-56 overflow-clip rounded-3xl sm:h-72">
                  <LifeCover category={item} className="size-full" />
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night from-15% to-transparent" />
                  <span className="absolute inset-x-5 bottom-5 text-copy font-semibold leading-tight text-white transition-colors group-hover:text-gold-400 sm:text-title-s">
                    {item.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="display mt-20 text-center text-h3 text-white lg:mt-28">
          Hear it <span className="text-gold-400">from the team</span>
        </h3>
        <ul className="mx-auto mt-10 grid max-w-[68rem] gap-5 md:grid-cols-3">
          {employeeStories.map((s) => (
            <li key={s.name} className="reveal">
              <figure className="person-card person-lift group flex h-full flex-col rounded-3xl p-7">
                <blockquote className="text-lead leading-relaxed text-white">&ldquo;{s.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-7">
                  <Portrait person={s} className="size-16" />
                  <span>
                    <span className="block font-semibold text-white">{s.name}</span>
                    <span className="mt-0.5 block text-note text-gold-400">{s.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
          {employeeStories.length === 0 &&
            storySlots.map((role) => (
              <li key={role} className="reveal">
                <div className="person-card person-lift group flex h-full flex-col items-start rounded-3xl p-7">
                  <PlaceholderTag>Story to come</PlaceholderTag>
                  <p className="mt-6 text-copy leading-relaxed text-white/75">Their own words: what they do, and why they stay.</p>
                  <div className="mt-auto flex items-center gap-4 pt-7">
                    <Portrait person={{ role }} className="size-16" />
                    <p className="font-semibold leading-snug text-white">{role}</p>
                  </div>
                </div>
              </li>
            ))}
        </ul>
        {storiesAreSamples && <p className="mt-6 text-center text-note text-white/60">Sample stories, for design review. Real ones will come from the team.</p>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Work environment */

function Day() {
  const places = [
    ...company.offices.map((o) => ({ title: o.city, text: o.lines.join(", "), href: directionsLink(o.lines), icon: "building" as const })),
    { title: "On the ground", text: careersPage.fieldWork, href: null, icon: "pin" as const },
  ];
  return (
    <section id="workplace" className="border-t border-white/10 bg-panel">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Work environment"
          title={
            <>
              A day <span className="text-gold-400">at Krish</span>
            </>
          }
        >
          Some of us work at a desk and some at a depot. This is how one campaign passes through the day.
        </SectionHead>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {careersPage.day.map((d, i) => (
            <li key={d.when} className="reveal group">
              <div className="mb-5 hidden items-center gap-3 lg:flex" aria-hidden="true">
                <span className="size-3.5 shrink-0 rounded-full bg-gold-400 shadow-[0_0_14px_2px_color-mix(in_srgb,var(--color-gold-400)_50%,transparent)]" />
                <span className={cx("h-0.5 flex-1 rounded-full", i < 3 ? "bg-gold-400/50" : "bg-gradient-to-r from-gold-400/50 to-transparent")} />
              </div>
              <div className="flex h-full flex-col overflow-clip rounded-3xl border border-white/12 bg-night lg:h-[calc(100%-2.125rem)]">
                <div className="h-52 overflow-hidden bg-brand-900">
                  <Img name={d.image} alt="" className="size-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="text-copy font-medium text-gold-400">{d.when}</p>
                  <h3 className="display mt-2 text-title text-white">{d.title}</h3>
                  <p className="mt-2.5 text-copy leading-relaxed text-white/75">{d.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-note text-white/65">{careersPage.dayNote}</p>

        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {places.map((p) => (
            <li key={p.title} className="flex gap-5 rounded-3xl border border-white/12 bg-night p-6 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                <Icon name={p.icon} size={19} />
              </span>
              <div>
                <h3 className="text-title-s font-semibold text-white">{p.title}</h3>
                <p className="mt-1.5 text-copy leading-relaxed text-white/70">{p.text}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-gold-400 hover:text-gold-300"
                  >
                    Get directions <Icon name="arrow-up-right" size={15} stroke={2.2} />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Growth and benefits */

function Growth() {
  const { levels, levelsNote, benefits, confirmed } = careersPage;
  return (
    <>
      <GoldPanel id="growth" aria-label="Professional growth" className="grid gap-x-14 gap-y-12 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-4">
          <Kicker dark>Professional growth</Kicker>
          <h2 className="display reveal mt-5 text-h2">Room to move up</h2>
          <p className="mt-6 max-w-[36ch] text-copy leading-relaxed text-brand-950/80">Start where your experience fits and take on more as you go.</p>
          {!confirmed && (
            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-note text-brand-950/85">
              <PlaceholderTag onGold /> {levelsNote}
            </p>
          )}
        </div>
        {/* each step is one size larger than the last: wider on phones, taller on wide screens */}
        <ol className="grid gap-2 lg:col-span-8 lg:grid-cols-5 lg:items-end lg:gap-3">
          {levels.map((level, i) => (
            <li
              key={level}
              className="reveal flex w-[calc(56%+var(--n)*11%)] items-center justify-between gap-4 rounded-2xl bg-brand-950 px-5 py-4 text-white lg:h-[calc(7.5rem+var(--n)*3.6rem)] lg:w-auto lg:flex-col lg:items-start lg:rounded-3xl lg:p-5"
              style={{ "--n": i } as CSSProperties}
            >
              <span className="display order-2 text-title-s text-gold-400 lg:order-none lg:text-h3">{i + 1}</span>
              <span className="text-copy font-semibold leading-tight">{level}</span>
            </li>
          ))}
        </ol>
      </GoldPanel>

      <section id="benefits">
        <div className="wrap py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <h2 className="display text-h2 text-white">
              What comes <span className="text-gold-400">with the job</span>
            </h2>
            {!confirmed && <PlaceholderTag>Details to come from Krish</PlaceholderTag>}
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.title} className={cx("reveal rounded-3xl border border-white/20 bg-card p-7", !b.text && "border-dashed")}>
                <Icon name={b.icon} size={30} stroke={1.5} className="text-gold-400" />
                <h3 className="mt-6 text-title-s font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-copy text-white/65">{b.text ?? "To be confirmed"}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ How we hire */

function Hiring() {
  return (
    <section id="hiring" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display reveal text-h2 text-white">
            How <span className="text-gold-400">we hire</span>
          </h2>
          {!careersPage.confirmed && <PlaceholderTag>Steps to be confirmed</PlaceholderTag>}
        </div>
        <ol className="relative mt-14 grid gap-y-9 md:grid-cols-4 md:gap-x-6">
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-7 top-7 w-0.5 -translate-x-1/2 bg-gradient-to-b from-gold-400 to-gold-400/20 md:bottom-auto md:right-[12%] md:h-0.5 md:w-auto md:translate-x-0 md:bg-gradient-to-r"
          />
          {careersPage.hiring.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:block">
              <span className="relative grid size-14 shrink-0 place-items-center rounded-full border-2 border-gold-400 bg-night text-gold-400">
                <Icon name={step.icon} size={22} stroke={1.8} />
              </span>
              <div className="md:mt-6">
                <h3 className="text-title-s font-semibold text-white">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-1.5 max-w-[26ch] text-copy leading-relaxed text-white/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Questions */

function Questions() {
  return (
    <section id="faq" className="border-t border-white/10">
      <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="display reveal text-h2 text-white lg:col-span-4">
          Before <span className="text-gold-400">you apply</span>
        </h2>
        <div className="lg:col-span-8">
          {careersPage.faqs.map((f) => (
            <details key={f.q} className="group border-t border-white/12 last:border-b">
              <summary className="flex items-center justify-between gap-6 py-6 text-lead font-semibold text-white transition-colors hover:text-gold-400">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-gold-400 group-open:bg-gold-400 group-open:text-brand-950">
                  <Icon name="plus" size={16} stroke={2} />
                </span>
              </summary>
              <div className="max-w-[68ch] pb-7 pr-12 text-copy leading-relaxed text-white/70">
                {f.a ?? <PlaceholderTag>Answer to come from Krish</PlaceholderTag>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
