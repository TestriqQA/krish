import { cases, formatsFor, installations, networkById, type CaseStudy } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";
import { FactsBand, PageHero } from "./pages";
import { PlaceholderTag } from "./PlaceholderTag";
import { Cta, primaryBtn, SectionHead } from "./sections";
import { CaseGrid, caseHref } from "./stories";

/* ------------------------------------------------------------------ Case studies: list */

export function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumb="Case studies"
        label="Case studies"
        title={
          <>
            Work that&rsquo;s <span className="text-gold-400">already up</span>
          </>
        }
        lead="Campaigns and installations across Maharashtra's transit networks: what we put in place, where it went, and what came of it."
      />
      <section>
        <div className="wrap pb-20 lg:pb-28">
          <CaseGrid />
        </div>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ Case studies: one story */

export function CaseStudyPage({ study: c }: { study: CaseStudy }) {
  const network = networkById(c.network);
  const at = cases.indexOf(c);
  const others = [...cases.slice(at + 1), ...cases.slice(0, at)].slice(0, 3);
  return (
    <>
      <PageHero
        parent={{ label: "Case studies", href: pageHref(2, "case-studies") }}
        crumb={c.title}
        label={`${network.name} · ${c.kind}`}
        title={c.title}
        lead={c.summary}
      >
        <div className="rounded-[2rem] overflow-hidden bg-brand-900">
          <Img name={c.image} alt={c.imageAlt} priority className="aspect-[4/3] w-full object-cover" style={{ objectPosition: c.focus }} />
        </div>
      </PageHero>

      <FactsBand facts={c.facts} />

      <section>
        <div className="wrap py-20 lg:py-28">
          {c.sample && (
            <p className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-3 text-copy text-white/70">
              <PlaceholderTag>Sample</PlaceholderTag> An invented campaign, to show how a case study will look. A real one will replace it.
            </p>
          )}
          {c.draftNote && (
            <p className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-3 text-copy text-white/70">
              <PlaceholderTag>Draft</PlaceholderTag> {c.draftNote.replace(/^Draft\. /, "")}
            </p>
          )}
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="display text-h3 text-white">The story in short</h2>
              <p className="mt-6 text-title leading-relaxed text-white/90">{c.intro}</p>
            </div>
            <dl className="self-start rounded-3xl border border-white/12 bg-[#1c1030] px-6 py-2 sm:px-8 lg:col-span-5">
              {c.brief.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-white/10 py-4 last:border-0">
                  <dt className="text-note font-semibold text-gold-400">{label}</dt>
                  <dd className="text-note leading-relaxed text-white/90">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-16 border-b border-white/12 lg:mt-20">
            {c.story.map((s) => (
              <div key={s.title} className="reveal grid gap-x-12 gap-y-4 border-t border-white/12 py-9 lg:grid-cols-12">
                <h2 className="display text-title text-gold-400 lg:col-span-4">{s.title}</h2>
                <div className="max-w-[58ch] space-y-4 text-lead leading-relaxed text-white/85 lg:col-span-8">
                  {s.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {s.title === "The result" && c.pending && (
                    <ul className="flex flex-wrap gap-2 pt-2">
                      {c.pending.map((item) => (
                        <li key={item} className="rounded-full border border-dashed border-white/30 px-4 py-1.5 text-note text-white/75">
                          {item}: to come
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#170d26]">
        <div className="wrap py-20 lg:py-24">
          <h2 className="display text-h2 text-white">
            What we <span className="text-gold-400">used</span>
          </h2>
          <ul className={cx("mt-10 grid gap-4 sm:grid-cols-2", c.media.length === 3 && "lg:grid-cols-3", c.media.length === 4 && "lg:grid-cols-4")}>
            {c.media.map((m) => (
              <li key={m.title} className="reveal flex flex-col overflow-clip rounded-3xl border border-white/12 bg-night">
                <Img
                  name={m.image}
                  alt={m.imageAlt}
                  className={cx("w-full bg-brand-900 object-cover", c.media.length === 2 ? "aspect-[16/9]" : "aspect-[4/3]")}
                />
                <div className="p-6">
                  <h3 className="text-title-s font-bold leading-tight text-white">{m.title}</h3>
                  <p className="mt-1.5 text-note font-semibold text-gold-400">{m.detail}</p>
                  <p className="mt-3 text-note leading-relaxed text-white/75">{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="wrap py-20 lg:py-24">
          <h2 className="display text-h2 text-white">{c.steps.title}</h2>
          <ol className="mt-12 grid gap-y-10 lg:grid-cols-4">
            {c.steps.items.map((step) => (
              // the line runs down the side on phones and across the top on large screens
              <li key={step.when} className="relative border-l border-white/20 pl-7 lg:border-l-0 lg:border-t lg:pl-0 lg:pr-8 lg:pt-7">
                <span aria-hidden className="absolute -left-[7px] top-1 size-3.5 rounded-full bg-gold-400 lg:-top-[7px] lg:left-0" />
                <p className="text-note font-semibold text-gold-400">{step.when}</p>
                <h3 className="mt-2 text-title-s font-bold leading-tight text-white">{step.title}</h3>
                <p className="mt-2.5 text-note leading-relaxed text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {c.network === "msrtc" && (
        <section className="border-t border-white/10 bg-[#170d26]">
          <div className="wrap py-20 lg:py-28">
            <SectionHead
              kicker="On site"
              title={
                <>
                  From the <span className="text-gold-400">bus stands</span>
                </>
              }
            />
            <ul className="mt-12 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-3">
              {installations.map((p) => (
                <li key={p.image} className="reveal">
                  <Img name={p.image} alt={p.alt} className="aspect-[4/3] w-full rounded-2xl bg-brand-900 object-cover sm:rounded-3xl" />
                  <p className="mt-3 font-semibold text-white">{p.city}</p>
                  <p className="mb-4 text-note text-white/65">{p.stand}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={cx("border-t border-white/10", c.network !== "msrtc" && "bg-[#170d26]")}>
        <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <h2 className="display text-h2 text-white lg:col-span-4">
            Planning <span className="text-gold-400">something similar?</span>
          </h2>
          <ul className="lg:col-span-8">
            {c.tips.map((tip) => (
              <li key={tip.title} className="reveal flex gap-5 border-t border-white/12 py-6 first:border-0 first:pt-0 last:pb-0">
                <span aria-hidden className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                  <Icon name="check" size={17} stroke={2.4} />
                </span>
                <div>
                  <h3 className="text-title-s font-bold leading-tight text-white">{tip.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-copy leading-relaxed text-white/75">{tip.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="wrap flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="display text-h3 text-white">Put your brand on {network.name}</h2>
            <p className="mt-3 text-copy text-white/70">
              Available now:{" "}
              {formatsFor(network.id)
                .filter((f) => f.status === "available")
                .map((f) => f.short)
                .join(", ")}
            </p>
          </div>
          <QuoteButton preset={{ networks: [network.id] }} className={cx(primaryBtn, "shrink-0")}>
            Get a quote <Icon name="arrow-right" size={17} stroke={2.2} />
          </QuoteButton>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-white/10 bg-[#170d26]">
          <div className="wrap py-16 lg:py-20">
            <h2 className="display text-h3 text-white">
              More <span className="text-gold-400">case studies</span>
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <a
                    href={caseHref(o)}
                    className="group flex h-full flex-col overflow-clip rounded-3xl border border-white/12 bg-night transition-colors hover:border-gold-400/70"
                  >
                    <span className="block h-44 overflow-hidden bg-brand-900">
                      <Img
                        name={o.image}
                        alt=""
                        className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                        style={{ objectPosition: o.focus }}
                      />
                    </span>
                    <span className="block p-6">
                      <span className="block text-note font-semibold text-gold-400">{networkById(o.network).name}</span>
                      <span className="mt-1.5 block text-title-s font-bold leading-tight text-white">{o.title}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
