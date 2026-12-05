import { officialPackagingImage, samplingGuideImage } from "@/lib/brand-assets";
import legacyPaths from "@/lib/legacy-packaging-assets.json";
import oldSamplingPaths from "@/lib/legacy-sampling-assets.json";
import type { ProductImage } from "@/lib/retail-types";

const storageOrigin = "https://pohsefmowgthjskmbkyg.supabase.co";
const publicBucketPath = "/storage/v1/object/public/website-media/";
const legacyPackaging = new Set(legacyPaths);
const legacySampling = new Set(oldSamplingPaths);

const measuredSizes = new Map([
  ["2026-11-19/65fc27e9-032f-442c-99b8-b88191afd308--.png", { width: 502, height: 495 }],
  ["2026-11-19/e25b8894-cbbc-43f7-b624-1ffd52d9e500--.png", { width: 502, height: 495 }],
  ["2026-11-19/0b8341d2-6161-4293-b822-21bf029f03ef--.png", { width: 506, height: 399 }],
  ["2026-11-19/66949cd9-3d1d-43ce-bba1-80dc66910e07--.png", { width: 506, height: 399 }],
]);

// The two replacement sets are derived from verified copies of the shared graphics.
export function displayProductImage(image: ProductImage): ProductImage {
  if (!image.url.startsWith(storageOrigin + publicBucketPath)) return image;
  const objectPath = new URL(image.url).pathname.slice(publicBucketPath.length);
  if (legacyPackaging.has(objectPath)) return officialPackagingImage;
  if (legacySampling.has(objectPath)) return samplingGuideImage;
  const size = measuredSizes.get(objectPath);
  return size ? { ...image, ...size } : image;
}
