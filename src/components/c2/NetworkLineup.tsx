"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { networks, type Network, type NetworkId } from "@/content/site";
import type { ImageName } from "@/content/media";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img, Logo } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";

/** The vehicle or place that stands for each network, and which part of the picture to keep in a tall or wide crop. */
const FACES: Record<NetworkId, { image: ImageName; tall: string; wide: string }> = {
  msrtc: { image: "msrtc-parel-depot", tall: "10% 50%", wide: "50% 62%" },
  "central-railway": { image: "csmt-train", tall: "72% 50%", wide: "50% 45%" },
  "western-railway": { image: "wr-ac-local", tall: "66% 50%", wide: "50% 55%" },
  nmmt: { image: "nmmt-bus-exterior", tall: "36% 50%", wide: "50% 60%" },
  "nagpur-metro": { image: "nagpur-metro-platform", tall: "23% 50%", wide: "30% 45%" },
};

/** The slices lean to the right, so the middle of the line-up sits a little left of the middle of the page. */
const CENTRE = 52;

function Details({ network: n }: { network: Network }) {
  return (
    <>
      <p className="label flex items-center gap-3 text-gold-400">
        <Icon name={n.mode === "Bus" ? "bus" : n.mode === "Train" ? "train" : "metro"} size={18} stroke={1.8} />
        {n.mode} · {n.region}
      </p>
      <h3 className="display mt-4 text-[clamp(1.5rem,2.6vw,2.3rem)] text-white">{n.headline}</h3>
      <p className="mt-4 max-w-[56ch] text-[1.02rem] leading-relaxed text-white/75">{n.blurb}</p>
      <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-3">
        {n.facts.map(([label, value]) => (
          <div key={label}>
            <dt className="label text-[0.64rem] text-white/60">{label}</dt>
            <dd className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-white">{value}</dd>
          </div>
        ))}
      </dl>
      <QuoteButton
        preset={{ networks: [n.id] }}
        className="label rounded-full mt-7 inline-flex items-center gap-2.5 bg-gold-400 px-5 py-3.5 text-brand-950 transition-colors hover:bg-gold-300"
      >
        Enquire about {n.name} <Icon name="arrow-right" size={16} stroke={2.2} />
      </QuoteButton>
    </>
  );
}

function PartnerPlate() {
  return (
    <div className="flex flex-col items-center">
      <span className="rounded-2xl inline-block bg-white px-6 py-4">
        <Logo className="h-14 w-auto lg:h-16" />
      </span>
      <p className="label mt-4 text-center text-gold-400">One partner for all five</p>
    </div>
  );
}

/**
 * "Five networks. One partner." as a single picture: all five networks stand side by side in one
 * full-width line-up, and a line from each runs down into the Krish logo. Picking a network shows its details.
 * On phones the line-up turns into five stacked strips that open in place.
 */
export function NetworkLineup() {
  const [active, setActive] = useState(0);
  const [openStrip, setOpenStrip] = useState<NetworkId | null>(null); // phones: all closed at first, so the five show together
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const current = networks[active];

  /** The details sit below the line-up, so a click also brings them into view if they are off screen. */
  function choose(i: number) {
    setActive(i);
    panel.current?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: KeyboardEvent) {
    const last = networks.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      {/* desktop: one full-width line-up */}
      <div className="hidden lg:block">
        <div className="flex h-[clamp(26rem,36vw,40rem)] gap-3 pl-8 pr-[calc(2rem+3.8vw)]" role="tablist" aria-label="Media networks" onKeyDown={onKeyDown}>
          {networks.map((n, i) => {
            const on = i === active;
            return (
              <button
                key={n.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`c2-tab-${n.id}`}
                aria-selected={on}
                aria-controls="c2-network-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                className={cx(
                  "group relative flex-1 origin-bottom -skew-x-6 overflow-hidden rounded-[1.75rem] bg-brand-900 text-left ring-2 transition-shadow duration-300",
                  on ? "ring-gold-400" : "ring-transparent",
                )}
              >
                <span className="absolute inset-y-0 -right-[4.5rem] left-0 origin-bottom skew-x-6">
                  <Img
                    name={FACES[n.id].image}
                    alt=""
                    className={cx(
                      "absolute inset-0 size-full object-cover transition-[filter,transform] duration-700 ease-out-expo group-hover:scale-[1.04] group-hover:brightness-100",
                      on ? "brightness-105" : "brightness-[0.78]",
                    )}
                    style={{ objectPosition: FACES[n.id].tall }}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-night from-8% via-night/70 via-32% to-transparent to-62%" />
                  <span className="absolute bottom-8 left-8 right-[5.5rem]">
                    <span className={cx("display block text-[clamp(2.1rem,3.5vw,3.6rem)] transition-colors", on ? "text-gold-400" : "text-white")}>
                      {n.scale[0]}
                    </span>
                    <span className="mt-1.5 block text-[0.9rem] leading-snug text-white/80">{n.scale[1]}</span>
                    <span className="display mt-4 flex min-h-[2em] items-start text-[clamp(0.95rem,1.25vw,1.3rem)] leading-none text-white">{n.name}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* five lines into one partner */}
        <div className="pl-8 pr-[calc(2rem+3.8vw)]" aria-hidden="true">
          <div className="relative h-28">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
              {/* the chosen line is drawn last, so it stays on top where the lines meet */}
              {[...networks.keys()]
                .sort((a, b) => Number(a === active) - Number(b === active))
                .map((i) => (
                  <path
                    key={i}
                    d={`M${i * 20 + 10} 0V22C${i * 20 + 10} 62 ${CENTRE} 48 ${CENTRE} 100`}
                    stroke={i === active ? "var(--color-gold-400)" : "rgb(255 255 255 / 0.28)"}
                    strokeWidth={i === active ? 3 : 1.5}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
            </svg>
            {networks.map((n, i) => (
              <span
                key={n.id}
                className={cx(
                  "absolute top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] transition-colors duration-300",
                  i === active ? "border-night bg-gold-400" : "border-night bg-white",
                )}
                style={{ left: `${i * 20 + 10}%` }}
              />
            ))}
          </div>
        </div>

        <div className="wrap">
          <PartnerPlate />
          <div
            ref={panel}
            id="c2-network-panel"
            role="tabpanel"
            aria-labelledby={`c2-tab-${current.id}`}
            className="mt-8 grid scroll-mb-6 grid-cols-12 overflow-clip rounded-3xl border border-white/12 bg-[#1c1030]"
          >
            <div className="col-span-7 p-10 xl:p-12">
              <Details network={current} />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-px bg-white/12">
              {current.gallery.slice(1).map(([image, alt]) => (
                <div key={image} className="relative min-h-52 overflow-hidden bg-brand-900">
                  <Img name={image} alt={alt} className="absolute inset-0 size-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* phone and tablet: the same line-up, stacked */}
      <div className="lg:hidden">
        <ul className="wrap grid gap-3">
          {networks.map((n) => {
            const on = n.id === openStrip;
            return (
              <li key={n.id} className={cx("overflow-clip rounded-3xl border bg-[#1c1030] transition-colors", on ? "border-gold-400" : "border-white/12")}>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`c2-strip-${n.id}`}
                  onClick={() => setOpenStrip(on ? null : n.id)}
                  className="relative block h-32 w-full overflow-hidden text-left [outline-offset:-4px] sm:h-40"
                >
                  <Img name={FACES[n.id].image} alt="" className="absolute inset-0 size-full object-cover" style={{ objectPosition: FACES[n.id].wide }} />
                  <span className="absolute inset-0 bg-gradient-to-r from-night via-night/75 via-45% to-night/10" />
                  <span className="relative flex h-full px-5 sm:px-8 items-center justify-between gap-4">
                    <span>
                      <span className="display block text-[1.2rem] text-white sm:text-[1.6rem]">{n.name}</span>
                      <span className="mt-2.5 flex items-baseline gap-2 text-[0.92rem] text-white/85">
                        <span className="display text-[1.35rem] text-gold-400">{n.scale[0]}</span> {n.scale[1]}
                      </span>
                    </span>
                    <span
                      className={cx(
                        "grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300",
                        on ? "bg-gold-400 text-brand-950" : "bg-night/70 text-white",
                      )}
                    >
                      <Icon name="plus" size={18} stroke={2} className={cx("transition-transform duration-300", on && "rotate-45")} />
                    </span>
                  </span>
                </button>
                <div id={`c2-strip-${n.id}`} hidden={!on} className="px-5 py-8 sm:px-8">
                  <Details network={n} />
                </div>
              </li>
            );
          })}
        </ul>
        <span aria-hidden="true" className="mx-auto block h-12 w-[3px] bg-gold-400" />
        <PartnerPlate />
      </div>
    </>
  );
}
