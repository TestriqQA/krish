import type { ReactNode } from "react";
import {
  about,
  company,
  coverage,
  divisions,
  faqs,
  formats,
  gallery,
  installations,
  msrtcReach,
  networkById,
  networks,
  process,
  sectors,
  stats,
  strengths,
  upcomingFormats,
  whatsappLink,
} from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img, Logo } from "@/components/shared/Img";
import { MaharashtraMap } from "@/components/shared/MaharashtraMap";
import { QuoteButton } from "@/components/shared/Quote";
import { NetworkExplorer } from "./NetworkExplorer";

/* ------------------------------------------------------------------ Small shared pieces */

export function Eyebrow({ index, children, dark = false }: { index?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={cx("flex items-center gap-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em]", dark ? "text-gold-400" : "text-brand-600")}>
      {index && <span className={cx("tabular-nums", dark ? "text-white/60" : "text-ink-500")}>{index}</span>}
      <span className="h-px w-8 bg-gold-400" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({ index, label, title, children }: { index?: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Eyebrow index={index}>{label}</Eyebrow>
        <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.012em] text-ink-950">{title}</h2>
      </div>
      {children && <div className="self-end text-[1.02rem] leading-relaxed text-ink-600 lg:col-span-4 lg:col-start-9">{children}</div>}
    </div>
  );
}

const MODE_ICON = { Bus: "bus", Train: "train", Metro: "metro" } as const;

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* quiet concentric arcs, echoing the curves of the brand mark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className="pointer-events-none absolute -right-52 -top-64 size-[58rem] text-gold-400/60 max-lg:hidden"
      >
        <circle cx="50" cy="50" r="49.6" stroke="currentColor" strokeWidth="0.12" />
        <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="0.12" />
        <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.12" />
      </svg>

      <div className="wrap relative grid items-center gap-x-14 gap-y-14 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-6">
          <div className="rise">
            <Eyebrow>Outdoor &amp; transit media · Maharashtra</Eyebrow>
          </div>
          <h1 className="rise rise-1 mt-6 font-display text-[clamp(3.1rem,7.1vw,6.2rem)] leading-[0.93] tracking-[-0.018em] text-ink-950">
            Outdoor media that{" "}
            <span className="relative inline-block italic text-brand-600">
              moves
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-0 h-[0.11em] w-full text-gold-400"
              >
                <path d="M2 9C50 3 150 3 198 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>{" "}
            Maharashtra.
          </h1>
          <p className="rise rise-2 mt-7 max-w-[33rem] text-[1.12rem] leading-[1.65] text-ink-700">
            From Mumbai&rsquo;s local trains to {msrtcReach.stands} bus stands in {msrtcReach.districts} districts, {company.brand} places your brand where
            millions of people travel every day.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <QuoteButton className="group inline-flex items-center gap-3 rounded-[4px] bg-brand-600 px-7 py-4 text-[1rem] font-semibold text-white transition-colors hover:bg-brand-700">
              Get a quote
              <Icon name="arrow-right" size={18} stroke={2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </QuoteButton>
            <a href="#network" className="group inline-flex items-center gap-2.5 text-[1rem] font-semibold text-ink-900">
              <span className="border-b border-ink-300 pb-0.5 transition-colors group-hover:border-gold-500">Explore the network</span>
              <Icon name="arrow-down" size={17} className="text-brand-600 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <dl className="rise rise-4 mt-12 grid max-w-[34rem] grid-cols-3 border-t border-ink-200">
            {[
              ["5", "transit networks"],
              [msrtcReach.stands, "MSRTC bus stands"],
              ["960", "screens inside trains"],
            ].map(([value, label], i) => (
              <div key={label} className={cx("flex flex-col-reverse pt-5", i > 0 && "border-l border-ink-200 pl-5 sm:pl-7")}>
                <dt className="mt-1.5 text-[0.82rem] leading-snug text-ink-600">{label}</dt>
                <dd className="font-display text-[2.6rem] leading-none text-ink-950 sm:text-[3rem]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* photo composition */}
        <div className="relative lg:col-span-6">
          <div className="rise rise-2 relative mx-auto max-w-[35rem] pb-[8%] lg:mr-0">
            <div className="ml-auto w-[74%] overflow-hidden rounded-[4px] bg-ink-100">
              <Img
                name="in-train-screen"
                alt="A digital advertising screen inside a Mumbai local train, above seated commuters"
                priority
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[56%] overflow-hidden rounded-[4px] border-[6px] border-paper bg-ink-100 shadow-[0_34px_60px_-34px_rgb(46_22_69/0.55)]">
              <Img
                name="msrtc-parel-depot"
                alt="MSRTC buses at the Parel depot in Mumbai, with Krish advertising boards along the building"
                priority
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="absolute left-[2%] top-[9%] w-[10.5rem] rounded-[4px] border-t-[3px] border-gold-400 bg-white p-4 shadow-[0_24px_50px_-28px_rgb(46_22_69/0.5)] sm:w-[11.5rem] sm:p-5">
              <p className="font-display text-[2.7rem] leading-none text-brand-700">77</p>
              <p className="mt-2 text-[0.82rem] leading-snug text-ink-600">stations with digital displays, Mumbai to Surat</p>
            </div>
            <p className="absolute -right-8 top-4 hidden text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-ink-500 [writing-mode:vertical-rl] xl:block">
              {company.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Network strip */

export function NetworkStrip() {
  return (
    <section aria-label="Our media networks" className="border-y border-ink-200 bg-white">
      <div className="wrap">
        <ul className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5">
          {networks.map((n, i) => (
            <li key={n.id} className={cx("flex min-w-[12.5rem] shrink-0 items-center gap-3.5 py-5 pr-6 lg:min-w-0", i > 0 && "border-l border-ink-200 pl-6")}>
              <Icon name={MODE_ICON[n.mode]} size={22} stroke={1.4} className="shrink-0 text-brand-600" />
              <div>
                <p className="text-[0.98rem] font-semibold leading-tight text-ink-950">{n.name}</p>
                <p className="mt-0.5 text-[0.78rem] text-ink-500">{n.region}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Statement + numbers */

export function Statement() {
  return (
    <section className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <p className="reveal font-display text-[clamp(1.9rem,3.5vw,3.15rem)] leading-[1.13] tracking-[-0.01em] text-ink-950 lg:col-span-8">
            One partner for road, rail and metro.{" "}
            <span className="text-ink-500">
              Five transit networks, planned and managed by a single team — so your brand travels with Maharashtra, from the first local of the morning to the
              last bus home.
            </span>
          </p>
          <div className="self-end lg:col-span-3 lg:col-start-10">
            <p className="text-[0.98rem] leading-relaxed text-ink-600">
              {company.brand} is the outdoor and transit advertising division of {company.legalName}, established in {company.founded}.
            </p>
            <a href={pageHref(1, "about")} className="group mt-4 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-brand-700">
              <span className="border-b border-gold-500 pb-0.5">About the company</span>
              <Icon name="arrow-right" size={16} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-8 border-t border-ink-900 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="reveal flex flex-col-reverse justify-end border-b border-ink-200 py-7 xl:border-b-0">
              <dt className="mt-3">
                <span className="block text-[0.95rem] font-semibold leading-snug text-ink-900">{s.label}</span>
                <span className="mt-1 block text-[0.82rem] text-ink-500">{s.detail}</span>
              </dt>
              <dd className="font-display text-[3.6rem] leading-none text-brand-700">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 01 Media network */

export function NetworkSection() {
  return (
    <section id="network" className="bg-paper">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          index="01"
          label="Media network"
          title={
            <>
              Five networks. <em className="text-brand-600">One</em> media partner.
            </>
          }
        >
          Buses, bus stations, local trains and metro stations — choose a network to see where it runs and which formats are available.
        </SectionHead>
        <div className="mt-14 lg:mt-16">
          <NetworkExplorer />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 Formats */

const FEATURED = ["wr-in-train-screens", "nmmt-exterior-wrap", "msrtc-bus-stand-branding", "nagpur-platform-boards", "wr-station-displays", "cr-non-ac-wrap"];

export function Formats() {
  const featured = FEATURED.flatMap((id) => formats.find((f) => f.id === id) ?? []);
  return (
    <section id="formats" className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <SectionHead index="02" label="Advertising formats" title={<>A format for every moment of the journey.</>}>
          Waiting at the stand, walking to the platform, sitting in the train. Each format meets commuters at a different point in their day.
        </SectionHead>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {featured.map((f) => (
            <li key={f.id} className="reveal group flex flex-col">
              <div className="overflow-hidden rounded-[4px] bg-ink-100">
                <Img
                  name={f.image}
                  alt={f.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-6 flex items-center gap-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-brand-600">
                {networkById(f.network).name}
                <span className="size-1 rounded-full bg-gold-500" />
                <span className="text-ink-500">{f.kind}</span>
              </p>
              <h3 className="mt-2.5 font-display text-[1.75rem] leading-[1.12] text-ink-950">{f.name}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-600">{f.summary}</p>
              <dl className="mt-5 border-t border-ink-200">
                {f.specs.slice(0, 2).map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-ink-200 py-2.5 text-[0.88rem]">
                    <dt className="shrink-0 text-ink-500">{label}</dt>
                    <dd className="text-right font-medium text-ink-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-6 rounded-[4px] border border-ink-200 bg-paper p-7 lg:flex-row lg:items-center lg:gap-10 lg:p-9">
          <div className="shrink-0 lg:w-64">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-gold-800">Coming soon</p>
            <p className="mt-2 font-display text-[1.6rem] leading-tight text-ink-950">More media across the MSRTC network</p>
          </div>
          <ul className="flex flex-1 flex-wrap gap-2.5">
            {upcomingFormats.map((f) => (
              <li key={f.id} className="rounded-full border border-ink-200 bg-white px-4 py-2 text-[0.88rem] font-medium text-ink-800">
                {f.name}
              </li>
            ))}
          </ul>
          <QuoteButton preset={{ networks: ["msrtc"] }} className="group inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-brand-700">
            <span className="border-b border-gold-500 pb-0.5">Register your interest</span>
            <Icon name="arrow-right" size={16} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
          </QuoteButton>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Why Krish (dark band) */

export function Why({ index = "03" }: { index?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-950 text-white">
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="pointer-events-none absolute -bottom-72 -left-60 size-[56rem] text-white/[0.07]">
        <circle cx="50" cy="50" r="49.6" stroke="currentColor" strokeWidth="0.14" />
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.14" />
        <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="0.14" />
      </svg>
      <div className="wrap relative grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index={index} dark>
              Why Krish
            </Eyebrow>
            <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.03] tracking-[-0.012em]">
              One accountable partner, <em className="text-gold-400">from plan to platform.</em>
            </h2>
            <p className="mt-6 max-w-[30rem] text-[1.02rem] leading-relaxed text-brand-200">
              Agencies and brand teams come to us for reach across Maharashtra — and stay because a single team plans, installs, monitors and maintains every
              campaign.
            </p>
            <QuoteButton className="group mt-9 inline-flex items-center gap-3 rounded-[4px] bg-gold-400 px-6 py-3.5 text-[0.98rem] font-semibold text-brand-950 transition-colors hover:bg-gold-300">
              Talk to our team
              <Icon name="arrow-right" size={18} stroke={2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </QuoteButton>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ol>
            {strengths.map((s, i) => (
              <li key={s.title} className="reveal grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/15 py-8 sm:grid-cols-[4.5rem_1fr]">
                <span className="font-display text-[1.9rem] leading-none text-gold-400">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight">{s.title}</h3>
                  <p className="mt-2.5 max-w-[52ch] text-[1rem] leading-relaxed text-brand-200">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="border-t border-white/15 pt-6 text-[0.8rem] leading-relaxed text-brand-300">* {company.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 04 Coverage */

export function Coverage() {
  return (
    <section id="coverage" className="bg-paper">
      <div className="wrap grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:order-2 lg:col-span-5">
          <Eyebrow index="04">Coverage</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.03] tracking-[-0.012em] text-ink-950">
            From Mumbai&rsquo;s lifeline to <em className="text-brand-600">{msrtcReach.districts} districts.</em>
          </h2>
          <ul className="mt-9 border-b border-ink-200">
            {coverage.map((c) => (
              <li key={c.network} className="grid grid-cols-[9.5rem_1fr] gap-x-4 border-t border-ink-200 py-4 text-[0.95rem] sm:grid-cols-[11rem_1fr]">
                <span className="font-semibold text-ink-950">{networkById(c.network).name}</span>
                <span className="leading-snug text-ink-600">{c.where}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.8rem] text-ink-500">Illustrative map. Hover or tap a city to see the networks available there.</p>
        </div>
        <div className="reveal-fade lg:order-1 lg:col-span-7">
          <MaharashtraMap tone="light" id="c1-map" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 05 On the ground */

function GalleryFigure({ item, className, height }: { item?: (typeof gallery)[number]; className: string; height: string }) {
  if (!item) return null;
  return (
    <figure className={cx("reveal group", className)}>
      <div className={cx("overflow-hidden rounded-[4px] bg-ink-100", height)}>
        <Img name={item.image} alt={item.alt} className="size-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03]" />
      </div>
      <figcaption className="mt-3.5 flex items-center gap-2.5 text-[0.88rem]">
        <span className="font-semibold text-ink-950">{item.format}</span>
        <span className="h-3 w-px bg-ink-300" />
        <span className="text-ink-500">{item.network}</span>
      </figcaption>
    </figure>
  );
}

export function Gallery() {
  const [a, b, c, d, e] = gallery;
  return (
    <section id="work" className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <SectionHead index="05" label="On the ground" title={<>Where your brand will be seen.</>}>
          MSRTC photos are from our boards installed at bus stands across Maharashtra. Other networks are shown with representative visuals.
        </SectionHead>
        <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-12 lg:mt-16">
          <GalleryFigure item={a} className="md:col-span-7" height="h-60 sm:h-80 md:h-[27rem]" />
          <GalleryFigure item={b} className="md:col-span-5" height="h-72 sm:h-80 md:h-[27rem]" />
          <GalleryFigure item={c} className="md:col-span-4" height="h-56 md:h-[17rem]" />
          <GalleryFigure item={d} className="md:col-span-4" height="h-56 md:h-[17rem]" />
          <GalleryFigure item={e} className="md:col-span-4" height="h-56 md:h-[17rem]" />
        </div>

        {/* more real installations, one per city */}
        <div className="mt-16 border-t border-ink-200 pt-8 lg:mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <p className="font-display text-[1.7rem] leading-tight text-ink-950">
              Installed at <span className="text-brand-700">{msrtcReach.stands}</span> MSRTC bus stands
            </p>
            <p className="text-[0.88rem] text-ink-500">A few of them, from {msrtcReach.districts} districts</p>
          </div>
          <ul className="no-scrollbar -mx-5 mt-7 flex gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
            {installations.map((p) => (
              <li key={p.image} className="reveal w-[44vw] shrink-0 sm:w-auto">
                <div className="overflow-hidden rounded-[4px] bg-ink-100">
                  <Img name={p.image} alt={p.alt} className="aspect-[4/5] w-full object-cover" />
                </div>
                <p className="mt-3 text-[0.9rem] font-semibold text-ink-950">{p.city}</p>
                <p className="text-[0.8rem] text-ink-500">{p.stand}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 06 Process */

export function Process({ index = "06" }: { index?: string }) {
  return (
    <section className="bg-paper">
      <div className="wrap py-20 lg:py-28">
        <SectionHead index={index} label="How it works" title={<>From brief to live, in four steps.</>}>
          You deal with one team throughout. No handoffs between media owner, printer and installer.
        </SectionHead>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="reveal border-t border-ink-900 pt-6">
              <span className="font-display text-[3.4rem] leading-none text-brand-600">{i + 1}</span>
              <h3 className="mt-5 text-[1.12rem] font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-2.5 text-[0.96rem] leading-relaxed text-ink-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 07 About */

export function About() {
  return (
    <section id="about" className="bg-white">
      <div className="wrap grid gap-x-16 gap-y-14 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Eyebrow index="07">The company</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.03] tracking-[-0.012em] text-ink-950">
            Part of <em className="text-brand-600">Krish Intratrade</em> Pvt. Ltd.
          </h2>
          <p className="mt-7 text-[1.1rem] leading-relaxed text-ink-900">{about.lead}</p>
          <p className="mt-4 text-[1rem] leading-relaxed text-ink-600">{about.body}</p>
          <dl className="mt-9 grid grid-cols-2 gap-x-8 border-t border-ink-200">
            {about.facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse border-b border-ink-200 py-5">
                <dt className="mt-1.5 text-[0.85rem] leading-snug text-ink-600">{label}</dt>
                <dd className="font-display text-[2.2rem] leading-none text-ink-950">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-semibold text-brand-700">
            <a href={pageHref(1, "about")} className="border-b border-gold-500 pb-0.5 hover:text-brand-900">
              More about us →
            </a>
            <a href={pageHref(1, "team")} className="border-b border-gold-500 pb-0.5 hover:text-brand-900">
              Meet the team →
            </a>
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-ink-500">Our business divisions</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {divisions.map((d) => (
              <li
                key={d.title}
                className={cx(
                  "reveal rounded-[4px] border p-7",
                  d.current ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 bg-paper text-ink-900",
                )}
              >
                {d.current && (
                  <span className="mb-4 inline-block rounded-full bg-gold-400 px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-brand-950">
                    Krish Outdoor Media
                  </span>
                )}
                <h3 className="font-display text-[1.6rem] leading-tight">{d.title}</h3>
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

          <div className="mt-10 border-t border-ink-200 pt-7">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-ink-500">Who we work with</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[1rem] text-ink-800">
              {sectors.map((s) => (
                <li key={s} className="flex items-center gap-2.5">
                  <span className="size-1 rounded-full bg-gold-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 08 FAQ */

export function Faq() {
  return (
    <section id="faq" className="bg-paper">
      <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <Eyebrow index="08">Before you book</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] leading-[1.03] tracking-[-0.012em] text-ink-950">
            Questions we hear most.
          </h2>
          <p className="mt-6 text-[1rem] leading-relaxed text-ink-600">Can&rsquo;t find your answer here? Our sales team is one call or message away.</p>
          <div className="mt-6 space-y-2.5 text-[0.98rem] font-semibold text-ink-950">
            <a href={company.phoneHref} className="flex items-center gap-3 hover:text-brand-700">
              <Icon name="phone" size={17} className="text-brand-600" /> {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-brand-700">
              <Icon name="mail" size={17} className="shrink-0 text-brand-600" /> {company.email}
            </a>
          </div>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-t border-ink-200 last:border-b" open={i === 0}>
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
  );
}

/* ------------------------------------------------------------------ Contact / CTA */

export function Cta() {
  return (
    <section id="contact" className="bg-paper">
      <div className="wrap pb-20 lg:pb-28">
        <div className="relative overflow-hidden rounded-[6px] bg-brand-900 px-6 py-14 text-white sm:px-12 lg:px-20 lg:py-24">
          <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="pointer-events-none absolute -right-48 -top-48 size-[46rem] text-gold-400/25">
            <circle cx="50" cy="50" r="49.6" stroke="currentColor" strokeWidth="0.16" />
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.16" />
            <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="0.16" />
          </svg>
          <div className="relative grid gap-x-12 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow dark>Start a campaign</Eyebrow>
              <h2 className="reveal mt-6 font-display text-[clamp(2.6rem,5.6vw,4.9rem)] leading-[0.98] tracking-[-0.015em]">
                Let&rsquo;s put your brand <em className="text-gold-400">in motion.</em>
              </h2>
              <p className="mt-6 max-w-[32rem] text-[1.08rem] leading-relaxed text-brand-100">
                Tell us where you want to be seen. We&rsquo;ll recommend the right media and send a quotation built for your campaign.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <QuoteButton className="group inline-flex items-center gap-3 rounded-[4px] bg-gold-400 px-7 py-4 text-[1rem] font-semibold text-brand-950 transition-colors hover:bg-gold-300">
                  Request a quotation
                  <Icon name="arrow-right" size={18} stroke={2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
                </QuoteButton>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/30 px-7 py-4 text-[1rem] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <Icon name="whatsapp" size={18} /> WhatsApp us
                </a>
              </div>
            </div>
            <dl className="self-end lg:col-span-4 lg:col-start-9">
              {[
                ["Call", company.phoneDisplay, company.phoneHref],
                ["Email", company.email, `mailto:${company.email}`],
              ].map(([label, value, href]) => (
                <div key={label} className="border-t border-white/20 py-5">
                  <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-brand-300">{label}</dt>
                  <dd className="mt-1.5 break-all font-display text-[1.5rem] leading-tight">
                    <a href={href} className="hover:text-gold-300">
                      {value}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="border-t border-white/20 pt-5">
                <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-brand-300">Visit</dt>
                <dd className="mt-1.5 text-[0.98rem] leading-relaxed text-brand-100">Chh. Sambhajinagar · Nariman Point, Mumbai — by appointment</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Footer */

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white pb-24 md:pb-0">
      <div className="wrap grid gap-x-12 gap-y-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="h-14 w-auto" />
          <p className="mt-6 font-display text-[1.5rem] italic leading-tight text-brand-700">{company.tagline}</p>
          <p className="mt-3 max-w-[34ch] text-[0.93rem] leading-relaxed text-ink-600">
            Outdoor and transit advertising across Maharashtra, from {company.legalName}.
          </p>
          <ul className="mt-6 flex gap-2.5">
            {(["linkedin", "instagram", "facebook"] as const).map((s) => (
              <li key={s}>
                <a
                  href="#top"
                  aria-label={s}
                  className="grid size-10 place-items-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                >
                  <Icon name={s} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Media network" className="lg:col-span-2">
          <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-ink-500">Media network</p>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-800">
            {networks.map((n) => (
              <li key={n.id}>
                <a href={pageHref(1, "", "network")} className="hover:text-brand-700">
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-ink-500">Company</p>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-800">
            {[
              ["About KIPL", pageHref(1, "about")],
              ["Our team", pageHref(1, "team")],
              ["Business divisions", pageHref(1, "about", "divisions")],
              ["Advertising formats", pageHref(1, "", "formats")],
              ["FAQ", pageHref(1, "", "faq")],
              ["Contact us", pageHref(1, "contact")],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="hover:text-brand-700">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
          {company.offices.map((o) => (
            <address key={o.label} className="not-italic">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-ink-500">{o.label}</p>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-ink-800">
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

      <div className="border-t border-ink-200">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.8rem] text-ink-500 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} All rights reserved.
          </p>
          <p className="max-w-[60ch] lg:text-center">{company.disclaimer}</p>
          <p className="flex gap-5">
            <a href="#top" className="hover:text-ink-900">
              Privacy policy
            </a>
            <a href="#top" className="hover:text-ink-900">
              Terms of use
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
