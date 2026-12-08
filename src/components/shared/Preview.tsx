"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_W = 1440;
const FRAME_H = 900;

/**
 * A live, scaled-down view of a concept page (a real iframe, not a screenshot),
 * so the overview always shows the current state of each design.
 */
export function Preview({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / FRAME_W));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-ink-100" style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
        style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}
      />
    </div>
  );
}
