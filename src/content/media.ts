import { IMAGES } from "./images.gen";
import { PHOTOS } from "./photos.gen";

/**
 * Every picture in /public/images with its intrinsic size:
 *   - IMAGES: crops of the client's deck and rate card (scripts/build-assets.mjs), "representative visuals"
 *   - PHOTOS: real MSRTC bus-stand installation photographs (scripts/build-photos.mjs)
 */
export const MEDIA = { ...IMAGES, ...PHOTOS } as const;
export type ImageName = keyof typeof MEDIA;
