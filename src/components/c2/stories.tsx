import {
  caseNeeds,
  caseSlots,
  cases,
  networkById,
  lifeIsReal,
  teamLife,
  testimonialSlots,
  testimonials,
  testimonialsAreSamples,
  type CaseStudy,
  type LifeCategory,
} from "@/content/site";
import { asset, cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { LifeCover } from "./LifePage";
import { Portrait } from "./people";
import { PlaceholderTag } from "./PlaceholderTag";
import { SectionHead } from "./sections";

/* ------------------------------------------------------------------ Case studies */

export const lifeHref = (c: LifeCategory) => asset(`/concept-2/life/${c.slug}/`);
export const caseHref = (c: CaseStudy) => asset(`/concept-2/case-studies/${c.slug}/`);

/**
 * The case studies as picture cards. On the homepage (`short`): the first one large and two smaller ones.
 * On the case studies page: the first one across the full width, the rest in pairs.
 */
export function CaseGrid({ short = false }: { short?: boolean }) {
  const shown = short ? cases.slice(0, 3) : cases;
  const samples = shown.some((c) => c.sample);
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {shown.map((c, i) => {
          const small = short && i > 0;
          return (
            <li
              key={c.slug}
              className={cx(
                "reveal",
                i === 0 && "md:col-span-2",
                short ? (i === 0 ? "lg:col-span-6" : "lg:col-span-3") : i === 0 ? "lg:col-span-12" : "lg:col-span-6",
              )}
            >
              <a
                href={caseHref(c)}
                className="group relative flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-900 [outline-offset:-4px]"
              >
                <Img
                  name={c.image}
                  alt={c.imageAlt}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                  style={{ objectPosition: c.focus ?? "60% 0%" }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-night from-25% via-night/85 via-52% to-transparent to-82%" />
                <span className={cx("relative block p-7", !small && "lg:p-9")}>
                  <span className="block text-note font-semibold text-gold-400">
                    {networkById(c.network).name} · {c.kind}
                  </span>
                  <span className={cx("display mt-3 block text-white", small ? "text-title-s" : "text-h3")}>{c.title}</span>
                  <span className={cx("mt-3 block max-w-[44ch] leading-relaxed text-white/80", small ? "text-note" : "text-copy")}>{c.summary}</span>
                  <span className="label mt-6 inline-flex items-center gap-2.5 text-gold-400">
                    Read the story
                    <Icon name="arrow-right" size={16} stroke={2.2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
        {/* without samples: empty places for the campaigns that are still to come */}
        {!samples &&
          caseSlots.map((s) => (
            <li
              key={s.title}
              className={cx(
                "reveal flex flex-col overflow-clip rounded-3xl border border-dashed border-white/20 bg-[#1c1030]",
                short ? "lg:col-span-3" : "lg:col-span-6",
              )}
            >
              <div className="relative h-60 overflow-hidden bg-brand-900 lg:min-h-60 lg:flex-1">
                <Img name={s.image} alt={s.imageAlt} className="absolute inset-0 size-full object-cover" style={{ objectPosition: s.focus }} />
              </div>
              <div className="p-6">
                <h3 className="display text-title-s text-white">{s.title}</h3>
                <p className="mt-2.5 text-note leading-relaxed text-white/65">Needed from the client: {caseNeeds.toLowerCase()}.</p>
              </div>
            </li>
          ))}
      </ul>
      {samples && (
        <p className="mt-6 text-note text-white/60">
          Apart from the MSRTC bus stands, these are sample campaigns, for design review. Real campaigns will replace them.
        </p>
      )}
    </>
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
          <CaseGrid short />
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
            <li key={t.name} className="reveal">
              <figure className="person-card person-lift group flex h-full flex-col rounded-3xl p-7 sm:p-8">
                <svg viewBox="0 0 40 30" aria-hidden="true" className="h-7 w-auto self-start fill-gold-400">
                  <path d="M0 30V17C0 7 6 1 16 0V6C11 7 8 10 8 14H16V30ZM22 30V17C22 7 28 1 38 0V6C33 7 30 10 30 14H38V30Z" />
                </svg>
                <blockquote className="mt-6 text-lead leading-relaxed text-white">{t.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-8">
                  <Portrait person={t} className="size-16" />
                  <span>
                    <span className="block text-copy font-bold text-white">{t.name}</span>
                    <span className="mt-0.5 block text-note text-gold-400">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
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
        {testimonialsAreSamples && (
          <p className="mt-6 text-note text-white/60">Sample testimonials, for design review. Words from real clients will replace them.</p>
        )}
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
                <LifeCover category={item} className="aspect-[4/3] sm:aspect-[3/2]" />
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
        {!lifeIsReal && <p className="mt-6 text-note text-white/60">{teamLife.note}</p>}
      </div>
    </section>
  );
}
