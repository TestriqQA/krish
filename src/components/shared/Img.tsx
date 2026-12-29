import type { CSSProperties } from "react";
import { brandFiles } from "@/content/cms";
import { pictureOf, type ImageName } from "@/content/media";
import { asset } from "@/lib/site";

type Props = {
  name: ImageName;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold images load eagerly and with high priority. */
  priority?: boolean;
  /** Another picture for screens narrower than 1024 px, for example an upright one for phones. */
  phone?: ImageName;
};

/**
 * Static-export friendly image. Files are pre-optimised WebP (see scripts/build-assets.mjs);
 * intrinsic width/height come from the generated manifest so nothing shifts while loading.
 * Pictures from the CMS come from Sanity's image server, which offers them in several sizes.
 */
export function Img({ name, alt, className, style, priority = false, phone }: Props) {
  const { w, h, focus, src, srcSet } = pictureOf(name);
  const image = (
    // eslint-disable-next-line @next/next/no-img-element -- static export: images are optimised at build time
    <img
      // `sizes` before `src`: Safari would otherwise start loading the wrong file
      sizes={srcSet && (priority ? "100vw" : "auto, 100vw")}
      srcSet={srcSet}
      src={src ?? asset(`/images/${name}.webp`)}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={focus ? { objectPosition: focus, ...style } : style}
    />
  );
  if (!phone) return image;
  const small = pictureOf(phone);
  return (
    // `contents`: the <img> keeps its place in the layout, as if the <picture> were not there
    <picture className="contents">
      <source media="(max-width: 1023px)" srcSet={small.srcSet ?? small.src ?? asset(`/images/${phone}.webp`)} sizes="100vw" width={small.w} height={small.h} />
      {image}
    </picture>
  );
}

/** The company logo, exactly as supplied (vector, original colours), unless the team has uploaded another one in the CMS. */
export function Logo({ className, variant = "full" }: { className?: string; variant?: "full" | "mark" }) {
  const full = variant === "full";
  const uploaded = full ? brandFiles.logo : brandFiles.mark;
  const { w, h, src } = uploaded
    ? pictureOf(uploaded)
    : full
      ? { w: 558, h: 205, src: asset("/brand/logo.svg") }
      : { w: 140, h: 152, src: asset("/brand/mark.svg") };
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small drawing, served as it is
    <img src={src} width={w} height={h} alt={full ? "Krish Intratrade Pvt. Ltd. — Outdoor Media" : "Krish"} className={className} />
  );
}
