"use client";

import { useState, type CSSProperties } from "react";
import { teamPage } from "@/content/site";
import { cx } from "@/lib/site";
import { Icon, type IconName } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";

const ICONS: IconName[] = ["route", "layers", "eye", "shield"];

/** Twelve, three, six and nine o'clock on the track, which sits 15% in from the edge. */
const SPOTS: CSSProperties[] = [
  { left: "50%", top: "15%" },
  { left: "85%", top: "50%" },
  { left: "50%", top: "85%" },
  { left: "15%", top: "50%" },
];

/**
 * "How every campaign runs": a light travels round one track and each stage lights up as it arrives,
 * with Krish in the middle. All movement is CSS (see "Campaign orbit" in globals.css).
 */
export function CampaignOrbit() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cx("orbit mx-auto w-full max-w-[29rem]", paused && "orbit-paused")}>
      <div className="relative aspect-square">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-[22%] rounded-full bg-brand-500/45 blur-[60px]" />
          <div className="orbit-ticks absolute inset-[4%] rounded-full" />
          <div className="absolute inset-[15%] rounded-full border-2 border-white/12" />
          <div className="absolute inset-[26%] rounded-full border border-dashed border-white/15" />
          <div className="orbit-light absolute inset-[15%]">
            <div className="orbit-tail absolute inset-0 rounded-full" />
            <span className="absolute left-1/2 top-px size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_5px_var(--color-gold-400)]" />
          </div>
          <div className="absolute inset-[37%]">
            <span className="orbit-pulse absolute inset-0 rounded-full border-2 border-gold-400" />
            <span className="absolute inset-0 grid place-items-center rounded-full bg-white shadow-[0_0_50px_rgb(134_88_174/0.8)]">
              <Logo variant="mark" className="w-[46%]" />
            </span>
          </div>
        </div>

        <ol>
          {teamPage.workflow.map((step, i) => (
            <li key={step} className="absolute w-[30%] -translate-x-1/2 -translate-y-1/2" style={SPOTS[i]}>
              <div
                className="orbit-stage relative rounded-2xl border border-white/15 bg-[#1f1235] px-1 py-3 text-center sm:py-4"
                style={{ "--i": i } as CSSProperties}
              >
                <span aria-hidden="true" className="orbit-glow absolute -inset-px rounded-2xl border border-gold-400 shadow-[0_0_34px_rgb(255_201_5/0.35)]" />
                <span className="relative mx-auto grid size-9 place-items-center rounded-full bg-white/10 text-white sm:size-11">
                  <span aria-hidden="true" className="orbit-glow absolute inset-0 rounded-full bg-gold-400" />
                  <Icon name={ICONS[i]} size={20} stroke={1.8} className="orbit-icon relative" />
                </span>
                <span className="relative mt-2 block text-[0.74rem] font-bold tabular-nums leading-none text-gold-400 sm:text-[0.82rem]">0{i + 1}</span>
                <span className="relative mt-1.5 block text-[0.8rem] font-bold leading-none text-white sm:text-[1rem]">{step}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 flex items-start gap-4">
        <div>
          <p className="label text-white">How every campaign runs</p>
          <p className="mt-2.5 text-[0.95rem] leading-relaxed text-white/70">
            One team handles all four stages, so one partner is accountable for your campaign.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the animation" : "Pause the animation"}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-gold-400 hover:text-gold-400 motion-reduce:hidden"
        >
          <Icon name={paused ? "play" : "pause"} size={16} stroke={2} />
        </button>
      </div>
    </div>
  );
}
