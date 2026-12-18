import type { ComponentProps, CSSProperties, ReactNode } from "react";
import {
  about,
  company,
  coverage,
  divisions,
  faqs,
  gallery,
  installations,
  journey,
  msrtcReach,
  networkById,
  networks,
  process,
  sectors,
  stats,
  strengths,
  whatsappLink,
} from "@/content/site";
import type { ImageName } from "@/content/media";
import { cx, pageHref } from "@/lib/site";
import { Icon, type IconName } from "@/components/shared/Icon";
import { Img, Logo } from "@/components/shared/Img";
import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { QuoteButton } from "@/components/shared/Quote";
import { Board } from "./Board";
import { CorporateSite } from "./CorporateSite";
import { NetworkLineup } from "./NetworkLineup";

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
        <h2 className="display reveal mt-5 text-[clamp(2.2rem,5.2vw,4.6rem)] text-white">{title}</h2>
      </div>
      {children && <div className="self-end text-[1.05rem] leading-relaxed text-white/70 lg:col-span-4">{children}</div>}
    </div>
  );
}

/** The gold sections: a rounded panel set in from the screen edge, its content in line with the rest of the page. */
export function GoldPanel({ className, children, ...rest }: ComponentProps<"section">) {
  return (
    <section {...rest} className="p-3 text-brand-950 sm:p-5" style={{ "--focus": "var(--color-brand-950)" } as CSSProperties}>
      <div className="rounded-[2rem] bg-gold-400 lg:rounded-[2.5rem]">
        <div className={cx("mx-auto w-full max-w-[80rem] px-6 sm:px-7", className)}>{children}</div>
      </div>
    </section>
  );
}

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;
export const primaryBtn =
  "label rounded-full inline-flex items-center gap-3 bg-gold-400 px-7 py-[1.15rem] text-[0.82rem] text-brand-950 transition-colors hover:bg-gold-300";

/* ------------------------------------------------------------------ Hero */

const HERO_PANELS: { image: ImageName; alt: string; pos: string; title: string; sub: string }[] = [
  {
    image: "msrtc-nashik-mahamarg",
    alt: "Passengers below a Krish advertising board at Nashik Mahamarg bus stand",
    pos: "50% 40%",
    title: "Road",
    sub: "MSRTC · N.M.M.T.",
  },
  { image: "csmt-train", alt: "A Mumbai local train at the platform", pos: "66% 50%", title: "Rail", sub: "Central · Western Railway" },
  { image: "nagpur-metro-platform", alt: "A Nagpur Metro train at a station", pos: "22% 50%", title: "Metro", sub: "Nagpur Metro" },
];

export function Hero() {
  return (
    <section id="top" className="relative -mt-[4.75rem] overflow-hidden pt-[4.75rem] lg:-mt-[5.5rem] lg:pt-[5.5rem]">
      {/* atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[20%] -top-[30%] size-[70rem] rounded-full bg-brand-600/35 blur-[140px]" />
        <div className="absolute -left-[15%] top-[45%] size-[40rem] rounded-full bg-brand-700/25 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      </div>

      <div className="wrap relative pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div className="rise">
          <Kicker>Outdoor &amp; transit media · Maharashtra</Kicker>
        </div>
        <h1 className="display rise rise-1 mt-6 text-[clamp(2.05rem,8.7vw,7.4rem)] text-white">
          Your brand.
          <br />
          <span className="whitespace-nowrap text-gold-400">Every journey.</span>
        </h1>

        <div className="mt-9 grid items-start gap-x-12 gap-y-12 lg:mt-11 lg:grid-cols-12">
          <div className="rise rise-2 lg:col-span-4">
            <p className="max-w-[30rem] text-[1.14rem] leading-relaxed text-white/75">
              Wherever Maharashtra moves, your brand can be seen — at bus stations, on local trains, across city buses and inside metro stations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteButton className={primaryBtn}>
                Get a quote <Icon name="arrow-right" size={17} stroke={2.2} />
              </QuoteButton>
              <a href="#formats" className="label group inline-flex items-center gap-2.5 py-3 text-[0.82rem] text-white">
                <span className="border-b-2 border-white/25 pb-1 transition-colors group-hover:border-gold-400">See what&rsquo;s available</span>
                <Icon name="arrow-down" size={16} stroke={2.2} className="text-gold-400" />
              </a>
            </div>
            <p className="label mt-10 text-white/60">{company.tagline}</p>
          </div>

          {/* three leaning panels: road, rail, metro. The frame is skewed and its content skewed back. */}
          <div className="rise rise-3 flex h-[17rem] gap-2 pr-10 sm:h-[24rem] sm:gap-3 sm:pr-14 lg:col-span-8 lg:h-[27rem] lg:pr-16">
            {HERO_PANELS.map((p, i) => (
              <div key={p.title} className="group relative flex-1 origin-bottom -skew-x-8 overflow-hidden rounded-2xl bg-brand-900 sm:rounded-[1.75rem]">
                <div className="absolute inset-y-0 -right-16 left-0 origin-bottom skew-x-8">
                  <Img
                    name={p.image}
                    alt={p.alt}
                    priority
                    className="size-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                    style={{ objectPosition: p.pos }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/10 to-transparent" />
                  <div className="absolute bottom-5 left-3.5 sm:bottom-7 sm:left-7">
                    <p className="label text-[0.62rem] text-gold-400 sm:text-[0.7rem]">0{i + 1}</p>
                    <p className="display mt-1 text-[1.05rem] text-white sm:text-[2rem]">{p.title}</p>
                    <p className="mt-1 hidden text-[0.82rem] text-white/70 sm:block">{p.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Network strip */

export function NetworkStrip() {
  return (
    <section aria-label="Our media networks" className="border-y border-white/10 bg-white/[0.02]">
      <div className="wrap">
        <ul className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5">
          {networks.map((n, i) => (
            <li key={n.id} className={cx("flex min-w-[13rem] shrink-0 items-center gap-4 py-5 pr-6 lg:min-w-0", i > 0 && "border-l border-white/10 pl-6")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-400/50 text-gold-400">
                <Icon name={MODE_ICON[n.mode]} size={18} stroke={1.7} />
              </span>
              <div>
                <p className="text-[1.02rem] font-semibold leading-tight text-white">{n.name}</p>
                <p className="mt-0.5 text-[0.8rem] text-white/60">{n.region}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Availability board */

export function BoardSection() {
  return (
    <section id="formats" className="relative">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Now available for brand advertising"
          title={
            <>
              What&rsquo;s on <span className="text-gold-400">the board</span>
            </>
          }
        >
          Every format we offer, in one place. Filter by network, then tap a row to ask about locations, dates and a quotation.
        </SectionHead>
        <div className="mt-12 lg:mt-14">
          <Board />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Numbers (gold band) */

export function StatsBand() {
  return (
    <GoldPanel aria-label="Our network in numbers" className="py-14 lg:py-20">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 xl:grid-cols-6 xl:gap-x-10">
        {stats.map((s) => (
          <div key={s.label} className="reveal flex flex-col-reverse justify-end">
            <dt className="mt-3">
              <span className="label block text-[0.72rem] text-brand-950">{s.label}</span>
              <span className="mt-1 block text-[0.85rem] text-brand-900/70">{s.detail}</span>
            </dt>
            <dd className="display text-[clamp(2.8rem,4.6vw,4.1rem)]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </GoldPanel>
  );
}

/* ------------------------------------------------------------------ Networks */

export function NetworksSection() {
  return (
    <section id="network" className="overflow-hidden pb-20 pt-20 lg:pb-28 lg:pt-28">
      <div className="wrap">
        <SectionHead
          kicker="Our media network"
          title={
            <>
              Five networks. <span className="text-gold-400">One partner.</span>
            </>
          }
        >
          State buses, Mumbai&rsquo;s local trains, city buses and Nagpur&rsquo;s metro, all booked through one team. Choose a network to see what it offers.
        </SectionHead>
      </div>
      <div className="mt-12 lg:mt-14">
        <NetworkLineup />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Commuter journey (route line) */

export function Journey() {
  return (
    <section className="border-y border-white/10 bg-[#170d26]">
      <div className="wrap py-20 lg:py-24">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker>The commuter journey</Kicker>
            <h2 className="display reveal mt-5 text-[clamp(1.9rem,3.6vw,3.1rem)] text-white">
              From first glance <span className="text-gold-400">to lasting recall</span>
            </h2>
          </div>
          <p className="self-end text-[1.02rem] leading-relaxed text-white/70 lg:col-span-5">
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
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 grid size-[1.45rem] place-items-center rounded-full border-2 border-gold-400 bg-[#170d26]"
              >
                <span className="size-1.5 rounded-full bg-gold-400" />
              </span>
              <p className="label text-white/60">Stop 0{i + 1}</p>
              <h3 className="display mt-2.5 text-[1.5rem] text-white md:text-[1.12rem] lg:text-[1.5rem]">{step.title}</h3>
              <p className="mt-2 text-[1rem] text-white/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Coverage */

export function Coverage() {
  return (
    <section id="coverage" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 size-[52rem] -translate-y-1/2 rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div className="wrap relative grid items-center gap-x-14 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Kicker>Coverage</Kicker>
          <h2 className="display reveal mt-5 text-[clamp(2.1rem,4.4vw,3.9rem)] text-white">
            From major cities <span className="text-gold-400">to regional markets</span>
          </h2>
          <ul className="mt-9 border-b border-white/12">
            {coverage.map((c) => (
              <li key={c.network} className="grid grid-cols-[9rem_1fr] gap-x-4 border-t border-white/12 py-4 text-[0.98rem] sm:grid-cols-[11rem_1fr]">
                <span className="font-semibold text-white">{networkById(c.network).name}</span>
                <span className="leading-snug text-white/65">{c.where}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.82rem] text-white/60">Illustrative map. Hover or tap a city to see the networks available there.</p>
        </div>
        <div className="reveal-fade lg:col-span-7">
          <MaharashtraMap tone="dark" id="c2-map" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Why Krish (bento) */

const WHY_ICONS: IconName[] = ["shield", "route", "layers", "pin", "users"];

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

        <ul className="mt-12 grid gap-3 md:grid-cols-6 lg:mt-14">
          {strengths.map((s, i) => {
            const lead = i === 0;
            return (
              <li
                key={s.title}
                className={cx(
                  "rounded-3xl reveal flex flex-col p-8 lg:p-10",
                  i < 2 ? "md:col-span-3" : "md:col-span-2",
                  lead ? "bg-gold-400 text-brand-950" : i === 1 ? "bg-brand-700 text-white" : "bg-[#1c1030] text-white",
                )}
              >
                <div className="flex items-start justify-between">
                  <Icon name={WHY_ICONS[i]} size={34} stroke={1.5} className={lead ? "text-brand-950" : "text-gold-400"} />
                  <span className={cx("label tabular-nums", lead ? "text-brand-950/60" : "text-white/60")}>0{i + 1}</span>
                </div>
                <h3 className={cx("display mt-10 text-[1.55rem] lg:text-[1.8rem]", i < 2 && "lg:text-[2.2rem]")}>{s.title}</h3>
                <p className={cx("mt-3 max-w-[46ch] text-[1rem] leading-relaxed", lead ? "text-brand-950/80" : "text-white/70")}>{s.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[0.82rem] text-white/60">* {company.disclaimer}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Process */

export function Process() {
  return (
    <section className="border-t border-white/10 bg-[#170d26]">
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
            <li key={step.title} className="reveal bg-[#170d26] p-7 lg:p-8">
              <span className="display text-[3.4rem] text-gold-400">{i + 1}</span>
              <h3 className="mt-5 text-[1.2rem] font-bold text-white">{step.title}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-relaxed text-white/65">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Filmstrip gallery */

export function Filmstrip() {
  return (
    <section id="work" className="overflow-hidden">
      <div className="wrap pt-20 lg:pt-28">
        <SectionHead
          kicker="On the ground"
          title={
            <>
              Seen <span className="text-gold-400">in transit</span>
            </>
          }
        >
          Our boards are up at {msrtcReach.stands} MSRTC bus stands in {msrtcReach.districts} districts — these photos are from them. Other networks are shown
          with representative visuals.
        </SectionHead>
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-20 sm:scroll-px-8 sm:px-8 lg:mt-14 lg:scroll-px-[max(3rem,calc((100vw-82.5rem)/2+3rem))] lg:px-[max(3rem,calc((100vw-82.5rem)/2+3rem))] lg:pb-28">
        {[...gallery, ...installations.map((p) => ({ image: p.image, alt: p.alt, format: p.city, network: `MSRTC · ${p.stand}` }))].map((g, i) => (
          <figure key={g.image} className="rounded-3xl group relative w-[76vw] shrink-0 snap-start overflow-hidden bg-brand-900 sm:w-[23rem]">
            <Img
              name={g.image}
              alt={g.alt}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/5 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <p className="label text-gold-400">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span> · {g.network}
              </p>
              <p className="display mt-2 text-[1.5rem] text-white">{g.format}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function About() {
  return (
    <section id="about" className="border-t border-white/10">
      <div className="wrap grid gap-x-16 gap-y-14 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <Kicker>The company</Kicker>
          <h2 className="display reveal mt-5 text-[clamp(2.1rem,4.4vw,3.9rem)] text-white">
            Built on experience. <span className="text-gold-400">Ready for scale.</span>
          </h2>
          <p className="mt-7 text-[1.14rem] leading-relaxed text-white">{about.lead}</p>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-white/65">{about.body}</p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-clip rounded-3xl border border-white/10 bg-white/10">
            {about.facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end bg-night p-5 sm:px-6">
                <dt className="mt-2 text-[0.82rem] leading-snug text-white/55">{label}</dt>
                <dd className="display text-[1.25rem] text-white sm:text-[1.7rem]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            <a href={pageHref(2, "about")} className="label inline-flex items-center gap-2 text-gold-400 hover:text-gold-300">
              More about us <Icon name="arrow-right" size={15} stroke={2.2} />
            </a>
            <a href={pageHref(2, "team")} className="label inline-flex items-center gap-2 text-gold-400 hover:text-gold-300">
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
                  <h3 className={cx("display flex flex-wrap items-center gap-x-3 gap-y-2 text-[1.4rem]", d.current ? "text-gold-400" : "text-white")}>
                    {d.title}
                    {d.current && <span className="label rounded-full bg-gold-400 px-2.5 py-1 text-[0.6rem] text-brand-950">This website</span>}
                  </h3>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-white/60">{d.items.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="label mt-9 text-white/60">Who we work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {sectors.map((s) => (
              <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-[0.9rem] text-white/80">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal lg:col-span-12">
          <CorporateSite />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function Faq() {
  return (
    <section id="faq" className="border-t border-white/10 bg-[#170d26]">
      <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <Kicker>Before you book</Kicker>
          <h2 className="display reveal mt-5 text-[clamp(2.1rem,4vw,3.4rem)] text-white">
            Asked <span className="text-gold-400">often</span>
          </h2>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-white/65">
            Need something that isn&rsquo;t covered here? Our sales team is one call or message away.
          </p>
          <div className="mt-6 space-y-3 text-[1.02rem] font-semibold text-white">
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
              <summary className="flex items-center justify-between gap-6 py-6 text-[1.18rem] font-semibold text-white transition-colors hover:text-gold-400">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-gold-400 group-open:bg-gold-400 group-open:text-brand-950">
                  <Icon name="plus" size={16} stroke={2} />
                </span>
              </summary>
              <p className="max-w-[68ch] pb-7 pr-12 text-[1.02rem] leading-relaxed text-white/70">{f.a}</p>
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
        <h2 className="display reveal mt-6 text-[clamp(2.5rem,7.4vw,6.6rem)]">Let&rsquo;s put your brand in motion.</h2>
        <p className="mt-7 max-w-[34rem] text-[1.14rem] leading-relaxed text-brand-950/80">
          Tell us where you want to be seen. We&rsquo;ll recommend the right media and send a quotation built for your campaign.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <QuoteButton className="label rounded-full inline-flex items-center gap-3 bg-brand-950 px-7 py-[1.15rem] text-[0.82rem] text-white transition-colors hover:bg-brand-800">
            Request a quotation <Icon name="arrow-right" size={17} stroke={2.2} />
          </QuoteButton>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="label inline-flex items-center gap-2.5 rounded-full border-2 border-brand-950 px-7 py-[1.05rem] text-[0.82rem] text-brand-950 transition-colors hover:bg-brand-950 hover:text-white"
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
            <dd className="mt-1.5 break-all text-[1.3rem] font-bold leading-tight">
              <a href={href} className="hover:underline">
                {value}
              </a>
            </dd>
          </div>
        ))}
        <div className="border-t-2 border-brand-950/25 pt-5">
          <dt className="label text-brand-950/60">Visit</dt>
          <dd className="mt-1.5 text-[1rem] font-medium leading-relaxed">Chh. Sambhajinagar · Nariman Point, Mumbai — by appointment</dd>
        </div>
      </dl>
    </GoldPanel>
  );
}

/* ------------------------------------------------------------------ Footer */

export function Footer() {
  return (
    <footer className="bg-[#0d0716] pb-24 md:pb-0">
      <div className="wrap grid gap-x-12 gap-y-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="rounded-xl inline-block bg-white px-4 py-2.5">
            <Logo className="h-12 w-auto" />
          </span>
          <p className="display mt-7 text-[1.25rem] text-gold-400">{company.tagline}</p>
          <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-relaxed text-white/55">
            Outdoor and transit advertising across Maharashtra, from {company.legalName}
          </p>
          <ul className="mt-6 flex gap-2.5">
            {(["linkedin", "instagram", "facebook"] as const).map((s) => (
              <li key={s}>
                <a
                  href="#top"
                  aria-label={s}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950"
                >
                  <Icon name={s} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Media network" className="lg:col-span-2">
          <p className="label text-white/60">Media network</p>
          <ul className="mt-4 space-y-2.5 text-[0.98rem] text-white/80">
            {networks.map((n) => (
              <li key={n.id}>
                <a href={pageHref(2, "", "network")} className="hover:text-gold-400">
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <p className="label text-white/60">Company</p>
          <ul className="mt-4 space-y-2.5 text-[0.98rem] text-white/80">
            {[
              ["About KIPL", pageHref(2, "about")],
              ["Our team", pageHref(2, "team")],
              ["Careers", pageHref(2, "careers")],
              ["Business divisions", pageHref(2, "about", "divisions")],
              ["What's available", pageHref(2, "", "formats")],
              ["Coverage", pageHref(2, "", "coverage")],
              ["Case studies", pageHref(2, "case-studies")],
              ["FAQ", pageHref(2, "", "faq")],
              ["Contact us", pageHref(2, "contact")],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="hover:text-gold-400">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
          {company.offices.map((o) => (
            <address key={o.label} className="not-italic">
              <p className="label text-white/60">{o.label}</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-white/80">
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

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.82rem] text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} All rights reserved.
          </p>
          <p className="max-w-[60ch] lg:text-center">{company.disclaimer}</p>
          <p className="flex gap-5">
            <a href="#top" className="hover:text-white">
              Privacy policy
            </a>
            <a href="#top" className="hover:text-white">
              Terms of use
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
