import { formatsFor, installations, networkById, type CaseStudy } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";
import { FactsBand, PageHero } from "./pages";
import { PlaceholderTag } from "./PlaceholderTag";
import { Cta, primaryBtn, SectionHead } from "./sections";
import { CaseGrid } from "./stories";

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
          <Img name={c.image} alt={c.imageAlt} priority className="aspect-[4/3] w-full object-cover" />
        </div>
      </PageHero>

      <FactsBand facts={c.facts} />

      <section>
        <div className="wrap py-20 lg:py-28">
          {c.draftNote && (
            <p className="mb-12 flex flex-wrap items-center gap-x-4 gap-y-3 text-[0.95rem] text-white/70">
              <PlaceholderTag>Draft</PlaceholderTag> {c.draftNote.replace(/^Draft\. /, "")}
            </p>
          )}
          <dl className="border-b border-white/12">
            {c.story.map((s) => (
              <div key={s.title} className="reveal grid gap-x-12 gap-y-4 border-t border-white/12 py-9 lg:grid-cols-12">
                <dt className="display text-[1.5rem] text-gold-400 lg:col-span-4">{s.title}</dt>
                <dd className="max-w-[58ch] text-[1.15rem] leading-relaxed text-white/85 lg:col-span-8">{s.text}</dd>
              </div>
            ))}
          </dl>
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
                  <p className="mb-4 text-[0.9rem] text-white/65">{p.stand}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-white/10">
        <div className="wrap flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="display text-[clamp(1.6rem,3vw,2.5rem)] text-white">Put your brand on {network.name}</h2>
            <p className="mt-3 text-[1.02rem] text-white/70">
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
    </>
  );
}
