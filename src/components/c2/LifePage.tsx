import { teamLife, type LifeCategory, type LifeEvent } from "@/content/site";
import { cx, pageHref } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { MediaGallery } from "./life";
import { PageHero } from "./pages";
import { PlaceholderTag } from "./PlaceholderTag";
import { Cta } from "./sections";
import { lifeHref, PhotoSlot } from "./stories";

/** One kind of activity, such as celebrations, with all its events. */
export function LifePage({ category: c }: { category: LifeCategory }) {
  const others = teamLife.items.filter((x) => x.slug !== c.slug);
  return (
    <>
      <PageHero parent={{ label: "Team", href: pageHref(2, "team") }} crumb={c.title} label="Life at Krish" title={c.title} lead={c.text} />

      <section>
        <div className="wrap grid gap-20 pb-20 lg:gap-28 lg:pb-28">
          {c.events.map((e) => (
            <Event key={e.title} event={e} />
          ))}
          {c.events.length === 0 && [1, 2].map((n) => <EmptyEvent key={n} category={c} />)}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#170d26]">
        <div className="wrap py-16 lg:py-20">
          <h2 className="display text-h3 text-white">
            More from <span className="text-gold-400">Krish</span>
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <a
                  href={lifeHref(o)}
                  className="group flex h-full items-center gap-5 rounded-3xl border border-white/12 bg-night p-6 transition-colors hover:border-gold-400/70"
                >
                  <span className="grid size-13 shrink-0 place-items-center rounded-full bg-white/[0.08] text-gold-400 transition-colors group-hover:bg-gold-400 group-hover:text-brand-950">
                    <Icon name={o.icon} size={23} stroke={1.7} />
                  </span>
                  <span className="text-title-s font-bold leading-tight text-white">{o.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}

function Event({ event: e }: { event: LifeEvent }) {
  return (
    <article>
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {e.date && <p className="text-copy font-semibold text-gold-400">{e.date}</p>}
          <h2 className="display mt-2 text-h3 text-white">{e.title}</h2>
        </div>
        <p className="self-end text-lead leading-relaxed text-white/80 lg:col-span-7">{e.text}</p>
      </div>
      {e.media.length > 0 && (
        <div className="mt-8">
          <MediaGallery media={e.media} />
        </div>
      )}
    </article>
  );
}

/** Shows where an event's heading, text, photographs and video will go. */
function EmptyEvent({ category: c }: { category: LifeCategory }) {
  return (
    <article>
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PlaceholderTag>Date to come</PlaceholderTag>
          <h2 className="display mt-4 text-h3 text-white">Event heading</h2>
        </div>
        <p className="self-end text-lead leading-relaxed text-white/75 lg:col-span-7">
          Two or three lines about the event will appear here: what it was, who took part and what made the day special.
        </p>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {(["photo", "photo", "video", "photo", "photo"] as const).map((kind, i) => (
          <li key={i} className={cx("relative overflow-clip rounded-3xl", i === 0 && "col-span-2 row-span-2")}>
            {kind === "photo" ? (
              <PhotoSlot icon={c.icon} className="aspect-[4/3] size-full" />
            ) : (
              <div className="grid aspect-[4/3] size-full place-items-center bg-gradient-to-br from-brand-700 to-[#170d26]">
                <span className="grid size-14 place-items-center rounded-full border-2 border-gold-400 pl-1 text-gold-400">
                  <Icon name="play" size={24} stroke={2} />
                </span>
                <span className="absolute left-5 top-5">
                  <PlaceholderTag>Video to come</PlaceholderTag>
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** The cover of a category: the first photograph (or video picture) of its first event, once there is one. */
export function LifeCover({ category: c, className }: { category: LifeCategory; className?: string }) {
  const cover = c.events
    .flatMap((e) => e.media)
    .map((m) => (m.type === "photo" ? m.image : m.poster))
    .find(Boolean);
  if (!cover) return <PhotoSlot icon={c.icon} className={className} />;
  return (
    <div className={cx("overflow-hidden bg-brand-900", className)}>
      <Img name={cover} alt="" className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
    </div>
  );
}
