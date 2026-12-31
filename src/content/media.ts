import { cmsImages } from "./cms";
import { IMAGES } from "./images.gen";
import { PHOTOS } from "./photos.gen";

/**
 * Every picture in /public/images with its intrinsic size:
 *   - IMAGES: crops of the client's deck and rate card (scripts/build-assets.mjs), "representative visuals"
 *   - PHOTOS: real MSRTC bus-stand installation photographs (scripts/build-photos.mjs)
 */
export const MEDIA = { ...IMAGES, ...PHOTOS } as const;
/** A picture in this folder, or one from the CMS (their names start with "cms-"). */
export type ImageName = keyof typeof MEDIA | `cms-${string}`;

/** `focus` is the part that must stay visible when the picture is cropped, chosen in the CMS. */
type Picture = { w: number; h: number; focus?: string; src?: string; srcSet?: string };
export const pictureOf = (name: ImageName): Picture => (name in MEDIA ? MEDIA[name as keyof typeof MEDIA] : (cmsImages[name] ?? { w: 4, h: 3 }));
