import { caseNeeds, caseSlots, cases, networkById, teamLife, testimonialSlots, testimonials, type CaseStudy, type LifeCategory } from "@/content/site";
import { asset, cx, pageHref } from "@/lib/site";
import { Icon, type IconName } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { LifeCover } from "./LifePage";
import { PlaceholderTag } from "./PlaceholderTag";
import { SectionHead } from "./sections";

/* ------------------------------------------------------------------ Placeholders */

/** An empty picture frame, used until a real photograph arrives. */
export function PhotoSlot({ icon, className }: { icon: IconName; className?: string }) {
  return (
    <div className={cx("relative grid place-items-center overflow-hidden bg-gradient-to-br from-brand-800 to-[#170d26]", className)}>
      <Icon name={icon} size={44} stroke={1.2} className="text-white/30" />
      <span className="absolute left-5 top-5">
        <PlaceholderTag>Photo to come</PlaceholderTag>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ Case studies */

export const lifeHref = (c: LifeCategory) => asset(`/concept-2/life/${c.slug}/`);
export const caseHref = (c: CaseStudy) => asset(`/concept-2/case-studies/${c.slug}/`);

export function CaseGrid() {
  return (
    <ul className="grid gap-3 lg:grid-cols-12">
      {cases.map((c) => (
        <li key={c.slug} className="reveal lg:col-span-6">
          <a
            href={caseHref(c)}
            className="group relative flex h-full min-h-[27rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-900 [outline-offset:-4px]"
          >
            <Img
              name={c.image}
              alt={c.imageAlt}
              className="absolute inset-0 size-full object-cover object-[60%_0%] transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night from-10% via-night/70 via-42% to-transparent to-75%" />
            <span className="relative block p-7 lg:p-9">
              <span className="label block text-gold-400">
                {networkById(c.network).name} · {c.kind}
              </span>
              <span className="display mt-3 block text-h3 text-white">{c.title}</span>
              <span className="mt-3 block max-w-[44ch] text-copy leading-relaxed text-white/80">{c.summary}</span>
              <span className="label mt-6 inline-flex items-center gap-2.5 text-gold-400">
                Read the story
                <Icon name="arrow-right" size={16} stroke={2.2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
              </span>
            </span>
          </a>
        </li>
      ))}
      {caseSlots.map((s) => (
        <li key={s.title} className="reveal flex flex-col overflow-clip rounded-3xl border border-dashed border-white/20 bg-[#1c1030] lg:col-span-3">
          <PhotoSlot icon={s.icon} className="h-52 lg:h-auto lg:flex-1" />
          <div className="p-6">
            <h3 className="display text-title-s text-white">{s.title}</h3>
            <p className="mt-2.5 text-note leading-relaxed text-white/65">Needed from the client: {caseNeeds.toLowerCase()}.</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudies() {
  return (
    <section id="case-studies" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Case studies"
          title={
            <>
              Work that&rsquo;s <span className="text-gold-400">already up</span>
            </>
          }
        >
          What we put in place, where it went, and what came of it.
        </SectionHead>
        <div className="mt-12 lg:mt-14">
          <CaseGrid />
        </div>
        <a href={pageHref(2, "case-studies")} className="label mt-8 inline-flex items-center gap-2.5 text-gold-400 transition-colors hover:text-gold-300">
          All case studies <Icon name="arrow-right" size={16} stroke={2.2} />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Testimonials */

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Client testimonials"
          title={
            <>
              In our clients&rsquo; <span className="text-gold-400">own words</span>
            </>
          }
        />
        <ul className="mt-12 grid gap-3 md:grid-cols-3 lg:mt-14">
          {testimonials.map((t) => (
            <li key={t.name} className="reveal flex flex-col rounded-3xl bg-[#1c1030] p-8">
              <blockquote className="text-lead leading-relaxed text-white">&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="mt-auto pt-8 font-semibold text-white">{t.name}</p>
              <p className="mt-1 text-note text-white/65">
                {t.role}, {t.company}
              </p>
            </li>
          ))}
          {testimonials.length === 0 &&
            Array.from({ length: testimonialSlots }, (_, i) => (
              <li key={i} className="reveal flex min-h-64 flex-col items-start rounded-3xl border border-dashed border-white/20 bg-[#1c1030] p-8">
                <PlaceholderTag />
                <p className="mt-6 text-copy leading-relaxed text-white/75">A client&rsquo;s words about working with Krish Outdoor Media will appear here.</p>
                <p className="mt-auto pt-8 text-note text-white/60">Name, designation and company to be confirmed</p>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Team activities */

export function TeamLife() {
  return (
    <section id="life" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Life at Krish"
          title={
            <>
              More than <span className="text-gold-400">the media</span>
            </>
          }
        >
          {teamLife.lead}
        </SectionHead>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:gap-5">
          {teamLife.items.map((item) => (
            <li key={item.slug} className="reveal">
              <a href={lifeHref(item)} className="person-card person-lift group flex h-full flex-col overflow-clip rounded-3xl">
                <LifeCover category={item} className="h-64 lg:h-80" />
                <span className="flex flex-1 items-end justify-between gap-6 p-6 sm:p-7">
                  <span>
                    <span className="block text-title font-bold leading-tight text-white">{item.title}</span>
                    <span className="mt-2 block text-copy leading-relaxed text-white/75">{item.text}</span>
                    <span className="mt-4 flex items-center gap-2 text-note font-semibold text-gold-400">
                      <Icon name="camera" size={18} /> Photos and videos
                    </span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-brand-950">
                    <Icon name="arrow-right" size={20} stroke={2} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-note text-white/60">{teamLife.note}</p>
      </div>
    </section>
  );
}
