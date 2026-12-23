"use client";

import { useRef, useState, type PointerEvent } from "react";
import { heroSlides } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { QuoteButton } from "@/components/shared/Quote";
import { Kicker, primaryBtn } from "./sections";

const count = heroSlides.length;

/** Where a slide stands when another is showing: 0 is on screen, -1 waits on the left, 1 on the right. */
function place(slide: number, active: number) {
  const ahead = (slide - active + count) % count;
  return ahead > count / 2 ? ahead - count : ahead;
}

/**
 * The homepage banner. Slides move on by themselves and go round in a circle. They can be dragged with a finger
 * or the mouse, or picked by name. It waits while the pointer is on the text or the names.
 */
export function HeroSlider() {
  const [{ active, before }, setShown] = useState({ active: 0, before: 0 });
  const [drag, setDrag] = useState<number | null>(null); // how far the slides are being pulled, in pixels
  const start = useRef<{ x: number; id: number } | null>(null);
  const dragged = useRef(false); // a drag also ends in a click, which must not press a button

  const show = (i: number) => setShown(({ active: now }) => ({ active: (i + count) % count, before: now }));

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (!start.current || e.pointerId !== start.current.id) return;
    const moved = e.clientX - start.current.x;
    if (drag === null) {
      if (Math.abs(moved) < 8) return;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(moved);
  }

  function release() {
    start.current = null;
    if (drag === null) return;
    if (Math.abs(drag) > 60) show(active + (drag < 0 ? 1 : -1));
    setDrag(null);
  }

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className={cx(
        "hero-slider relative -mt-20 touch-pan-y select-none overflow-hidden bg-night lg:-mt-[5.75rem]",
        drag === null ? "cursor-grab" : "hero-dragging cursor-grabbing",
      )}
      onPointerDown={(e) => {
        dragged.current = false;
        if (e.button === 0) start.current = { x: e.clientX, id: e.pointerId };
      }}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={() => {
        start.current = null;
        setDrag(null);
      }}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        if (!dragged.current) return;
        dragged.current = false;
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className="grid">
        {heroSlides.map((s, i) => {
          const at = place(i, active);
          const on = at === 0;
          // going round, a slide crosses from one side to the other behind the scenes: no movement then
          const jumps = Math.abs(at - place(i, before)) > 1;
          // one main heading per page: the first slide has it, whichever slide is showing
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${s.tab}`}
              inert={!on}
              className={cx(
                "relative col-start-1 row-start-1 flex min-h-[44rem] lg:min-h-[min(50rem,100svh)]",
                drag === null && !jumps && "transition-transform duration-900 ease-out-expo motion-reduce:transition-none",
                on && "slide-on",
              )}
              style={{ transform: `translateX(calc(${at * 100}% + ${drag ?? 0}px))` }}
            >
              <div className="slide-frame absolute inset-x-0 top-0 h-[25rem] overflow-hidden sm:h-[32rem] lg:left-[26%] lg:h-full">
                <Img
                  name={s.image}
                  phone={s.imagePhone}
                  alt={s.imageAlt}
                  priority={i === 0}
                  className="slide-picture size-full object-cover"
                  style={{ objectPosition: s.focus }}
                />
                <div className="absolute -inset-px bg-gradient-to-t from-night from-5% via-night/60 via-40% to-transparent to-80% lg:hidden" />
                <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-night to-transparent lg:block" />
              </div>

              <div className="wrap relative flex flex-col justify-end pb-32 pt-64 sm:pt-80 lg:justify-center lg:pb-32 lg:pt-36">
                <div className="hero-hold max-w-[52rem]">
                  <Kicker>{s.label}</Kicker>
                  <Title className="display mt-5 text-hero text-white lg:text-h1">
                    {s.title[0]} <span className="block text-gold-400">{s.title[1]}</span>
                  </Title>
                  <p className="mt-6 max-w-[33rem] text-lead leading-relaxed text-white/85">{s.text}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                    <QuoteButton className={primaryBtn}>
                      Get a quote <Icon name="arrow-right" size={17} stroke={2.2} />
                    </QuoteButton>
                    <a href={pageHref(2, "", s.button.hash)} className="label group inline-flex items-center gap-2.5 py-3 text-white">
                      <span className="border-b-2 border-white/35 pb-1 transition-colors group-hover:border-gold-400">{s.button.label}</span>
                      <Icon name="arrow-down" size={16} stroke={2.2} className="text-gold-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-7 lg:pb-9">
        <div className="wrap">
          <div className="hero-hold pointer-events-auto grid max-w-60 grid-flow-col gap-2.5">
            {heroSlides.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show slide ${i + 1}: ${s.tab}`}
                  aria-current={on ? "true" : undefined}
                  onClick={() => show(i)}
                  className="group cursor-pointer py-2 text-left"
                >
                  <span aria-hidden="true" className="block h-0.5 overflow-hidden rounded-full bg-white/30">
                    {on && <span className="slide-line block h-full bg-gold-400" onAnimationEnd={() => show(active + 1)} />}
                  </span>
                  <span className={cx("mt-2 block text-note font-semibold transition-colors", on ? "text-gold-400" : "text-white/75 group-hover:text-white")}>
                    {s.tab}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
