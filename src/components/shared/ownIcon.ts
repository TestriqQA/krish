/**
 * Icons that the client's team uploads in the CMS. The website uses only the shape of the drawing: the colour comes from
 * the place where it stands, and its lines get the same thickness as the lines of our own icons there.
 * The Studio uses this file too, for its preview and its checks.
 */

/** The size of the drawing's own grid. Ours is 24. */
function grid(svg: string) {
  const [, , w, h] =
    /viewBox="([^"]+)"/
      .exec(svg)?.[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number) ?? [];
  return Math.max(w, h) || Number(/^<svg\b[^>]*\swidth="([\d.]+)/.exec(svg)?.[1]) || 24;
}

/** Gives every line the thickness `stroke`, measured on a grid of 24 like the `stroke` of <Icon>. */
export function evenLines(svg: string, stroke: number) {
  const width = Math.round(((stroke * grid(svg)) / 24) * 1000) / 1000;
  return svg
    .replace(/^<svg\b([^>]*)>/, (_, rest: string) => `<svg${rest.replace(/\sstroke-width="[^"]*"/, "")} stroke-width="${width}">`)
    .replace(/(<(?!svg\b)[^>]*\sstroke-width=")[^"]*/g, `$1${width}`)
    .replace(/(stroke-width:)[^;}"']+/g, `$1${width}`);
}

/** The drawing as a CSS picture, see `.own-icon` in globals.css. */
export const iconPicture = (svg: string, stroke: number) => `url("data:image/svg+xml,${encodeURIComponent(evenLines(svg, stroke))}")`;
