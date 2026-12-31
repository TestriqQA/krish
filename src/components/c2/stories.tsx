import { cases, networkById, teamLife, testimonials, type CaseStudy, type LifeCategory } from "@/content/site";
import { asset, cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { LifeCover } from "./LifePage";
import { Portrait } from "./people";
import { ComingSoon, primaryBtn, SectionHead } from "./sections";

/* ------------------------------------------------------------------ Case studies */

export const lifeHref = (c: LifeCategory) => asset(`/life/${c.slug}/`);
export const caseHref = (c: CaseStudy) => asset(`/case-studies/${c.slug}/`);

/** With fewer case studies than this, a card says that more are coming soon. */
const ENOUGH_CASES = 3;

/**
 * The case studies as picture cards. On the homepage (`short`): the first one large and two smaller ones. On the case
 * studies page: the first one across the full width, the rest in pairs. A single one stands beside "Coming soon".
 */
export function CaseGrid({ short = false }: { short?: boolean }) {
  const shown = short ? cases.slice(0, 3) : cases;
  const soon = cases.length < ENOUGH_CASES;
  const cards = shown.length + (soon ? 1 : 0);
  const size = (i: number) => {
    if (cards === 2) return i === 0 ? "lg:col-span-8" : "lg:col-span-4";
    if (i === 0) return cx("md:col-span-2", short ? "lg:col-span-6" : "lg:col-span-12");
    return short ? "lg:col-span-3" : "lg:col-span-6";
  };
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
      {shown.map((c, i) => {
        const small = short && i > 0;
        const wide = i === 0 && (cards === 2 || !short);
        return (
          <li key={c.slug} className={cx("reveal", size(i))}>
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
              {/* the shade lies below the text, or beside it on a wide card, so the picture stays visible */}
              <span
                className={cx(
                  "absolute inset-0 bg-gradient-to-t from-night from-25% via-night/85 via-52% to-transparent to-82%",
                  wide &&
                    (cards === 2 ? "lg:bg-gradient-to-r lg:from-15% lg:via-night/75 lg:via-58%" : "lg:bg-gradient-to-r lg:from-15% lg:via-night/70 lg:via-45%"),
                )}
              />
              <span className={cx("relative block p-7", !small && "lg:p-9")}>
                <span className="block text-note font-medium text-gold-400">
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
      {soon && (
        <li className={cx("reveal", size(shown.length))}>
          <div className="flex h-full min-h-64 flex-col justify-between gap-12 rounded-3xl border border-dashed border-white/25 bg-card p-7 lg:p-9">
            <span className="grid size-16 place-items-center rounded-full border border-gold-400/70 text-gold-400">
              <Icon name="clock" size={28} stroke={1.6} />
            </span>
            <div>
              <p className="text-note font-medium text-gold-400">More case studies</p>
              <p className="display mt-3 text-h3 text-white">Coming soon</p>
              <p className="mt-3 max-w-[44ch] text-copy leading-relaxed text-white/80">We are preparing more stories from our media network.</p>
            </div>
          </div>
        </li>
      )}
    </ul>
  );
}

/** Until the first case study is ready. */
export function CasesSoon() {
  return (
    <ComingSoon title="Coming soon" text="We are preparing stories from our media network, with photographs and details from the ground.">
      <a href={pageHref("media-network")} className={primaryBtn}>
        See our network <Icon name="arrow-right" size={17} stroke={2.2} />
      </a>
    </ComingSoon>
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
              Work <span className="text-gold-400">on the ground</span>
            </>
          }
        >
          What we put in place, where it went, and what came of it.
        </SectionHead>
        <div className="mt-12 lg:mt-14">{cases.length > 0 ? <CaseGrid short /> : <CasesSoon />}</div>
        {cases.length > 1 && (
          <a href={pageHref("case-studies")} className="label mt-8 inline-flex items-center gap-2.5 text-gold-400 transition-colors hover:text-gold-300">
            All case studies <Icon name="arrow-right" size={16} stroke={2.2} />
          </a>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Testimonials */

export function Testimonials() {
  if (testimonials.length === 0) return null;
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
                    <span className="block text-copy font-semibold text-white">{t.name}</span>
                    <span className="mt-0.5 block text-note text-gold-400">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Team activities */

export function TeamLife() {
  const { items } = teamLife;
  if (items.length === 0) return null;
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
          {items.map((item, i) => {
            // the last of an odd number takes the whole row, with its text beside the picture
            const wide = items.length % 2 === 1 && i === items.length - 1;
            return (
              <li key={item.slug} className={cx("reveal", wide && "sm:col-span-2")}>
                <a href={lifeHref(item)} className={cx("person-card person-lift group flex h-full flex-col overflow-clip rounded-3xl", wide && "lg:flex-row")}>
                  <LifeCover category={item} className={cx("aspect-[4/3] sm:aspect-[3/2]", wide && "lg:w-3/5 lg:shrink-0")} />
                  <span className={cx("flex flex-1 items-end justify-between gap-6 p-6 sm:p-7", wide && "lg:p-10")}>
                    <span>
                      <span className="block text-title font-semibold leading-tight text-white">{item.title}</span>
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
            );
          })}
        </ul>
      </div>
    </section>
  );
}
