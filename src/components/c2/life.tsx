"use client";

import { useRef, useState } from "react";
import type { LifeMedia } from "@/content/site";
import { asset, cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";

const titleOf = (m: LifeMedia) => (m.type === "photo" ? m.alt : m.title);

/** The photographs and videos of one event. A click opens the item large; the arrows move to the next one. */
export function MediaGallery({ media }: { media: readonly LifeMedia[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const item = index === null ? null : media[index];
  const step = (by: number) => setIndex((i) => ((i ?? 0) + by + media.length) % media.length);
  const round = "grid size-12 place-items-center rounded-full bg-night/85 text-white transition-colors hover:bg-gold-400 hover:text-brand-950";

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        {media.map((m, i) => {
          const picture = m.type === "photo" ? m.image : m.poster;
          return (
            <li key={i} className={cx(i === 0 && "col-span-2 row-span-2")}>
              <button
                type="button"
                aria-label={`${m.type === "photo" ? "Open photo" : "Play video"}: ${titleOf(m)}`}
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                }}
                className="group relative block aspect-[4/3] size-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 to-panel"
              >
                {picture && (
                  <Img name={picture} alt="" className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                )}
                {m.type === "video" && (
                  <span className="absolute inset-0 grid place-items-center bg-night/30">
                    <span className="grid size-16 place-items-center rounded-full bg-gold-400 pl-1 text-brand-950 transition-transform duration-300 group-hover:scale-110">
                      <Icon name="play" size={26} stroke={2} />
                    </span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={item ? titleOf(item) : undefined}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(100%-1.5rem,84rem)] overflow-hidden rounded-3xl border border-white/15 bg-night p-0 text-white backdrop:bg-night/85 backdrop:backdrop-blur-sm"
      >
        {item && (
          <>
            <div className="grid max-h-[84dvh] place-items-center bg-black">
              {item.type === "photo" ? (
                // `priority`: a picture that loads later is taken for a small one, because its width depends on the file.
                // `key`: the next picture must not stand in the place of the last one while it loads.
                <Img key={item.image} name={item.image} alt={item.alt} priority className="h-[84dvh] w-full object-contain max-md:h-auto" />
              ) : item.youtube ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              ) : (
                <video src={item.file && asset(item.file)} controls autoPlay playsInline className="max-h-[84dvh] w-full" />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 p-4 pl-6">
              <p className="text-copy text-white/85">{titleOf(item)}</p>
              <div className="flex shrink-0 gap-2">
                {media.length > 1 && (
                  <>
                    <button type="button" aria-label="Previous" onClick={() => step(-1)} className={round}>
                      <Icon name="arrow-right" size={19} className="rotate-180" />
                    </button>
                    <button type="button" aria-label="Next" onClick={() => step(1)} className={round}>
                      <Icon name="arrow-right" size={19} />
                    </button>
                  </>
                )}
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={round}>
                  <Icon name="close" size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
