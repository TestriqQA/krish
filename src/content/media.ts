import { IMAGES } from "./images.gen";
import { PHOTOS } from "./photos.gen";
import { SAMPLE_IMAGES } from "./sampleImages";

/**
 * Every picture in /public/images with its intrinsic size:
 *   - IMAGES: crops of the client's deck and rate card (scripts/build-assets.mjs), "representative visuals"
 *   - PHOTOS: real MSRTC bus-stand installation photographs (scripts/build-photos.mjs)
 *   - SAMPLE_IMAGES: AI-generated pictures for the design review, to be removed before launch
 */
export const MEDIA = { ...IMAGES, ...PHOTOS, ...SAMPLE_IMAGES } as const;
export type ImageName = keyof typeof MEDIA;
