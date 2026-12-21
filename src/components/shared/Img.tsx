import type { CSSProperties } from "react";
import { pictureOf, type ImageName } from "@/content/media";
import { asset } from "@/lib/site";

type Props = {
  name: ImageName;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold images load eagerly and with high priority. */
  priority?: boolean;
};

/**
 * Static-export friendly image. Files are pre-optimised WebP (see scripts/build-assets.mjs);
 * intrinsic width/height come from the generated manifest so nothing shifts while loading.
 * Pictures from the CMS come from Sanity's image server, which offers them in several sizes.
 */
export function Img({ name, alt, className, style, priority = false }: Props) {
  const { w, h, focus, src, srcSet } = pictureOf(name);
  return (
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
}

/** The company logo, exactly as supplied (vector, original colours). */
export function Logo({ className, variant = "full" }: { className?: string; variant?: "full" | "mark" }) {
  const full = variant === "full";
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG logo served as a static file
    <img
      src={asset(full ? "/brand/logo.svg" : "/brand/mark.svg")}
      width={full ? 558 : 140}
      height={full ? 205 : 152}
      alt={full ? "Krish Intratrade Pvt. Ltd. — Outdoor Media" : "Krish"}
      className={className}
    />
  );
}
