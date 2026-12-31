"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cx } from "@/lib/site";

/**
 * A number whose digits turn like a mileage counter each time it comes into view, one after the other. In a word, such
 * as "Statewide", the letters rise into place instead. The page itself always holds the real text, so search engines,
 * screen readers and people without motion get just that.
 */
export function RollingNumber({ value, delay = 0 }: { value: string; delay?: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const [turning, setTurning] = useState(false);

  useEffect(() => {
    let away = true;
    const inView = new IntersectionObserver(
      (entries) => {
        // after a quick scroll, "gone" and "back" can arrive together
        for (const entry of entries) {
          // it has to be out of sight before it turns again, so it stays calm at the edge of the screen;
          // the upper quarter of its box is empty
          if (entry.intersectionRatio < 0.25) {
            away = true;
            setTurning(false);
          } else if (away && entry.intersectionRatio >= 0.6) {
            away = false;
            setTurning(window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
          }
        }
      },
      // the header covers the top of the screen
      { rootMargin: "-96px 0px 0px 0px", threshold: [0, 0.25, 0.6] },
    );
    if (box.current) inView.observe(box.current);
    return () => inView.disconnect();
  }, []);

  const characters = [...value];
  const word = !/\d/.test(value);
  return (
    <span ref={box}>
      {turning ? (
        <>
          <span className="sr-only">{value}</span>
          <span aria-hidden="true" className="roll-window whitespace-pre">
            {characters.map((character, i) => {
              const digit = /\d/.test(character);
              return (
                <span
                  key={i}
                  className={cx("roll", digit ? "roll-digit" : word ? "roll-letter" : "roll-sign")}
                  style={{ "--digit": digit ? character : 0, "--wait": `${delay + i * 90}ms`, "--turn": `${1500 + i * 220}ms` } as CSSProperties}
                  // the last one stops last: from then on it is plain text again
                  onAnimationEnd={i === characters.length - 1 ? () => setTurning(false) : undefined}
                >
                  {character}
                </span>
              );
            })}
          </span>
        </>
      ) : (
        value
      )}
    </span>
  );
}
