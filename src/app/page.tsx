import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { Preview } from "@/components/shared/Preview";
import { asset, concepts } from "@/lib/site";

const sans = Geist({ subsets: ["latin"], variable: "--ff-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--ff-mono", display: "swap" });

const DETAILS = [
  {
    summary:
      "White space, an editorial serif and quiet gold accents. It lets the company's credentials and photography speak, the way an established corporate brand would.",
    bestIf: "you want the site to feel established and premium above everything else.",
    signature: "A network index: choose a network, read its story and formats beside it.",
    type: "Instrument Serif + Instrument Sans",
    swatches: ["#fbf9f6", "#693391", "#ffc905", "#1d1626"],
  },
  {
    summary: "Deep aubergine, heavy expanded type and diagonal cuts taken from your presentation deck. Confident, energetic and unmistakably about transit.",
    bestIf: "you want the website to carry the same energy as your sales deck.",
    signature: "A live-style availability board, plus network panels that open as you move across them.",
    type: "Anek Latin, by Mumbai's Ek Type (a matching Devanagari exists for Marathi)",
    swatches: ["#120a1c", "#693391", "#ffc905", "#ffffff"],
  },
  {
    summary: "The homepage works like a planning tool: say where and what, see the formats that fit, build a media plan and send it for a quotation.",
    bestIf: "enquiries are the priority and buyers should be able to shortlist media on their own.",
    signature: "Planner, searchable catalogue with full specs, placement drawings and a plan-to-quote flow.",
    type: "Geist + Geist Mono",
    swatches: ["#fafafc", "#693391", "#ffc905", "#1d1626"],
  },
];

const SHARED = [
  "Your logo and brand colours, exactly as supplied",
  "No rates anywhere: every path leads to “Request a quotation”",
  "Get a quote, WhatsApp and Call stay one tap away on phones",
  "All five networks and 18 formats from your rate card and deck",
  "Fast static pages, built on Next.js and ready for the Sanity CMS",
  "Keyboard-friendly, readable contrast, and calm motion throughout",
];

const PENDING = [
  "Photographs are taken from your deck and rate card as representative visuals; real campaign photography will replace them",
  "The enquiry form shows the complete flow but does not send yet",
  "Inner pages (each network and format, About, Contact) follow once a direction is chosen",
  "Audience figures, client names and testimonials are left out until you confirm them",
  "The coverage map is illustrative; the final map will use your location lists",
];

export default function Page() {
  return (
    <div
      className={`${sans.variable} ${mono.variable} min-h-dvh bg-paper font-sans text-ink-900`}
      style={{ "--ff-display": "var(--ff-body)" } as CSSProperties}
    >
      <header className="wrap flex items-center justify-between gap-6 pb-4 pt-8">
        <Logo className="h-14 w-auto" />
        <p className="hidden rounded-full border border-ink-200 bg-white px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-600 sm:block">
          Design review · {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
        </p>
      </header>

      <main className="wrap pb-24">
        <section className="max-w-[54rem] pb-12 pt-10 lg:pb-16 lg:pt-16">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-brand-600">Krish Outdoor Media · new website</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-950">
            Three directions for your new homepage.
          </h1>
          <p className="mt-6 max-w-[42rem] text-[1.12rem] leading-relaxed text-ink-600">
            Each concept is a working page, not a picture: open it, scroll it, try the buttons, and look at it on your phone as well. They share the same
            content and brand, and differ in personality and in how they lead a visitor to an enquiry.
          </p>
        </section>

        <ol className="grid gap-8 lg:gap-10">
          {concepts.map((c, i) => {
            const d = DETAILS[i];
            return (
              <li key={c.id}>
                <article className="grid overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-[0_1px_2px_rgb(18_12_26/0.04),0_30px_70px_-40px_rgb(18_12_26/0.3)] lg:grid-cols-12">
                  {/* live preview in a browser frame */}
                  <a
                    href={asset(`/${c.slug}/`)}
                    className="group relative block border-b border-ink-200 bg-ink-50 p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r"
                    aria-label={`Open concept ${c.id}: ${c.name}`}
                  >
                    <div className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-[0_20px_50px_-28px_rgb(18_12_26/0.45)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                      <div className="flex items-center gap-1.5 border-b border-ink-200 bg-ink-50 px-3.5 py-2.5">
                        <span className="size-2.5 rounded-full bg-ink-300" />
                        <span className="size-2.5 rounded-full bg-ink-300" />
                        <span className="size-2.5 rounded-full bg-ink-300" />
                        <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 font-mono text-[0.66rem] text-ink-500">kiploutdoormedia.com</span>
                      </div>
                      <Preview src={asset(`/${c.slug}/`)} title={`Preview of concept ${c.id}: ${c.name}`} />
                    </div>
                  </a>

                  <div className="flex flex-col p-7 sm:p-9 lg:col-span-5 lg:p-10">
                    <p className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-500">
                      <span className="grid size-7 place-items-center rounded-full bg-brand-600 text-[0.78rem] font-semibold text-white">{c.id}</span>
                      Concept {c.id} of 3
                    </p>
                    <h2 className="mt-4 text-[2.3rem] font-semibold leading-none tracking-[-0.04em] text-ink-950">{c.name}</h2>
                    <p className="mt-2 text-[1.08rem] font-medium text-brand-700">{c.idea}</p>
                    <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-600">{d.summary}</p>

                    <dl className="mt-6 space-y-3.5 border-t border-ink-100 pt-6 text-[0.92rem]">
                      <div className="grid grid-cols-[6.5rem_1fr] gap-x-3">
                        <dt className="pt-[0.15rem] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-500">Choose it if</dt>
                        <dd className="leading-snug text-ink-900">{d.bestIf}</dd>
                      </div>
                      <div className="grid grid-cols-[6.5rem_1fr] gap-x-3">
                        <dt className="pt-[0.15rem] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-500">Signature</dt>
                        <dd className="leading-snug text-ink-900">{d.signature}</dd>
                      </div>
                      <div className="grid grid-cols-[6.5rem_1fr] gap-x-3">
                        <dt className="pt-[0.15rem] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-500">Typeface</dt>
                        <dd className="leading-snug text-ink-900">{d.type}</dd>
                      </div>
                      <div className="grid grid-cols-[6.5rem_1fr] items-center gap-x-3">
                        <dt className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-500">Mood</dt>
                        <dd className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="flex">
                            {d.swatches.map((s) => (
                              <span
                                key={s}
                                className="-ml-1.5 size-6 rounded-full border-2 border-white shadow-[0_0_0_1px_var(--color-ink-200)] first:ml-0"
                                style={{ background: s }}
                              />
                            ))}
                          </span>
                          <span className="text-ink-700">{c.mood.join(" · ")}</span>
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-8 lg:mt-auto lg:pt-9">
                      <a
                        href={asset(`/${c.slug}/`)}
                        className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-600 px-6 py-3.5 text-[0.98rem] font-semibold text-white transition-colors hover:bg-brand-700"
                      >
                        Open {c.name}
                        <Icon name="arrow-right" size={18} stroke={2} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <section className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-2">
          <div className="rounded-3xl border border-ink-200 bg-white p-7 sm:p-9">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-brand-600">The same in all three</p>
            <ul className="mt-5 space-y-3.5">
              {SHARED.map((item) => (
                <li key={item} className="grid grid-cols-[1.6rem_1fr] gap-x-2.5 text-[0.98rem] leading-snug text-ink-800">
                  <span className="mt-0.5 grid size-5 place-items-center rounded-full bg-brand-600 text-white">
                    <Icon name="check" size={12} stroke={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-dashed border-ink-300 p-7 sm:p-9">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-gold-800">Placeholders for now</p>
            <ul className="mt-5 space-y-3.5">
              {PENDING.map((item) => (
                <li key={item} className="grid grid-cols-[1.6rem_1fr] gap-x-2.5 text-[0.98rem] leading-snug text-ink-700">
                  <span className="mt-[0.45rem] ml-1.5 size-1.5 rounded-full bg-gold-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-200">
        <div className="wrap flex flex-col gap-2 py-7 text-[0.84rem] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Prepared for Krish Intratrade Pvt. Ltd. · Design concepts for review</p>
          <p>This review build is hidden from search engines.</p>
        </div>
      </footer>
    </div>
  );
}
