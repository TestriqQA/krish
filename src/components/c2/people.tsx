"use client";

import { useRef, useState, type PointerEvent } from "react";
import { leadership, teamMembers, type Person } from "@/content/site";
import { cx } from "@/lib/site";
import { Avatar } from "./Avatar";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";

/* ------------------------------------------------------------------ Shared pieces */

/** A round portrait in a gold-to-purple ring that turns on hover. Until the photograph arrives it shows a plain figure. */
export function Portrait({ person, className }: { person: Pick<Person, "name" | "role" | "photo" | "avatar">; className: string }) {
  return (
    <span className={cx("relative block shrink-0 overflow-hidden rounded-full", className)}>
      <span className="person-ring absolute inset-0 rounded-full" />
      <span className="absolute inset-[3px] overflow-hidden rounded-full bg-brand-900">
        {person.photo ? (
          <Img
            name={person.photo}
            alt={person.name ?? person.role}
            className="size-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.07]"
          />
        ) : person.avatar ? (
          <Avatar
            look={person.avatar}
            label={`Drawn portrait: ${person.name ?? person.role}`}
            className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.07]"
          />
        ) : (
          <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.07]">
            <circle cx="50" cy="41" r="17" className="fill-brand-500/70" />
            <path d="M14 104c0-25 15-38 36-38s36 13 36 38z" className="fill-brand-500/70" />
          </svg>
        )}
      </span>
    </span>
  );
}

/** Tells the card where the pointer is, so its light can follow (see "People cards" in globals.css). */
export function followPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
  e.currentTarget.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
}

const firstName = (person: Person) => person.name?.split(" ")[0];
const pill = "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-note font-medium text-white/75";

/* ------------------------------------------------------------------ Leadership */

function LeaderCard({ person }: { person: Person }) {
  return (
    <div
      onPointerMove={followPointer}
      className="person-card group grid h-full content-center gap-x-10 gap-y-7 rounded-[calc(var(--radius-3xl)+0.25rem)] p-6 sm:p-9 md:grid-cols-[1fr_15rem]"
    >
      <div className="flex flex-col items-center justify-center md:order-2">
        <Portrait person={person} className="size-40 md:size-52" />
        {person.linkedin ? (
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950"
          >
            <Icon name="linkedin" size={17} /> Connect on LinkedIn
          </a>
        ) : (
          <p className="mt-6 text-note text-white/65">Photo and LinkedIn to come</p>
        )}
      </div>

      <div className="max-md:text-center">
        <p className="label text-gold-400">{person.role}</p>
        <h3 className="mt-3 text-h3 font-semibold leading-tight text-white">{person.name ?? "Name to be confirmed"}</h3>
        <p className={cx(pill, "mt-4")}>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-400" />
          {person.experience ?? "Experience to be confirmed"}
        </p>
        <p className="mt-5 text-copy leading-relaxed text-white/75">{person.bio}</p>
        {person.owns && (
          <div className="mt-6 border-t border-white/12 pt-5 text-left">
            <h4 className="text-copy font-semibold text-white">What {firstName(person) ?? "this role"} looks after</h4>
            <ul className="mt-3 grid gap-2.5">
              {person.owns.map((item) => (
                <li key={item} className="flex gap-3 text-copy leading-snug text-white/75">
                  <Icon name="check" size={17} stroke={2.4} className="mt-0.5 shrink-0 text-gold-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * One leader in front, the next ones waiting on either side. Use the arrows or dots, swipe,
 * or click a waiting card. It goes round in a circle and never moves on its own.
 */
export function LeadershipCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false); // a mouse drag also ends in a click, which must not pick a card
  const count = leadership.length;
  const go = (i: number) => setActive((i + count) % count);

  /** How many places a card is from the front: 0 is the front, negative waits on the left. */
  function place(i: number) {
    const ahead = (i - active + count) % count;
    return ahead > count / 2 ? ahead - count : ahead;
  }

  const arrow =
    "grid size-12 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950";

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Leadership team" className="overflow-x-clip">
      <ul
        className="wrap grid touch-pan-y py-4 [perspective:1600px]"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const moved = startX.current === null ? 0 : e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(moved) < 45) return;
          swiped.current = true;
          go(active + (moved < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {leadership.map((p, i) => {
          const at = place(i);
          const front = at === 0;
          return (
            <li
              key={p.role}
              aria-hidden={!front}
              onClick={() => {
                if (!front && !swiped.current) go(i);
              }}
              className={cx(
                "col-start-1 row-start-1 mx-auto w-full max-w-[50rem] transition-[transform,opacity] duration-700 ease-out-expo motion-reduce:transition-none",
                !front && "cursor-pointer select-none",
              )}
              style={{
                transform: front ? "none" : `translateX(${at * 74}%) scale(0.84) rotateY(${at * -16}deg)`,
                opacity: front ? 1 : Math.abs(at) === 1 ? 0.45 : 0,
                zIndex: 10 - Math.abs(at),
              }}
            >
              <div inert={!front} className="h-full">
                <LeaderCard person={p} />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" aria-label="Previous leader" onClick={() => go(active - 1)} className={arrow}>
          <Icon name="arrow-right" size={20} className="rotate-180" />
        </button>
        <ul className="flex">
          {leadership.map((p, i) => (
            <li key={p.role}>
              <button
                type="button"
                aria-label={p.role}
                aria-current={i === active ? "true" : undefined}
                onClick={() => go(i)}
                className="group grid h-11 min-w-8 place-items-center rounded-full"
              >
                <span
                  className={cx(
                    "block h-2 rounded-full transition-[width,background-color] duration-500 ease-out-expo",
                    i === active ? "w-9 bg-gold-400" : "w-2 bg-white/35 group-hover:bg-white",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Next leader" onClick={() => go(active + 1)} className={arrow}>
          <Icon name="arrow-right" size={20} />
        </button>
        <p aria-live="polite" className="sr-only">
          {leadership[active].role}, {active + 1} of {count}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ The rest of the team */

/** Photograph, name and role in front; profile, skills and LinkedIn on the back. Hover to turn it, or tap on a phone. */
function FlipCard({ person: p }: { person: Person }) {
  const [turned, setTurned] = useState(false);
  const face = "person-card flex flex-col rounded-3xl p-6 sm:p-7";
  return (
    <div
      className={cx("flip group h-full", turned && "flip-on")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setTurned(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setTurned(false)}
    >
      <div className="flip-inner">
        <div inert={turned} className={cx(face, "relative items-center justify-center text-center")}>
          <Portrait person={p} className="size-36" />
          <h4 className="mt-6 text-title-s font-semibold leading-tight text-white">{p.name ?? "Name to be confirmed"}</h4>
          <p className="mt-2 text-copy font-medium leading-snug text-gold-400">{p.role}</p>
          <button type="button" aria-label={`More about the ${p.role}`} onClick={() => setTurned(true)} className="absolute inset-0 rounded-3xl" />
        </div>

        <div inert={!turned} className={cx(face, "flip-back border-gold-400/60")} onClick={() => setTurned(false)}>
          <h4 className="text-title-s font-semibold leading-tight text-white">{p.name ?? "Name to be confirmed"}</h4>
          <p className="mt-1.5 text-note font-medium leading-snug text-gold-400">{p.role}</p>
          <p className="mb-5 mt-4 text-copy leading-relaxed text-white/80">{p.bio}</p>
          {p.skills && (
            <ul className="mt-auto flex flex-wrap gap-2">
              {p.skills.map((s) => (
                <li key={s} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-note font-medium text-white/80">
                  {s}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/12 pt-4 text-note">
            {p.linkedin ? (
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold-400"
              >
                <Icon name="linkedin" size={16} /> LinkedIn <Icon name="arrow-up-right" size={15} />
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 text-white/65">
                <Icon name="linkedin" size={16} /> LinkedIn to come
              </p>
            )}
            <button type="button" className="font-semibold text-gold-400 [@media(hover:hover)]:sr-only">
              Turn back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamCards() {
  return (
    <ul className="mx-auto grid max-w-[68rem] gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {teamMembers.map((p) => (
        <li key={p.role} className="min-h-[22rem]">
          <FlipCard person={p} />
        </li>
      ))}
    </ul>
  );
}
