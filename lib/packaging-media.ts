import { officialPackagingImage } from "@/lib/brand-assets";
import legacyPaths from "@/lib/legacy-packaging-assets.json";
import type { ProductImage } from "@/lib/retail-types";

const storageOrigin = "https://pohsefmowgthjskmbkyg.supabase.co";
const publicBucketPath = "/storage/v1/object/public/website-media/";
const legacyPackaging = new Set(legacyPaths);

// Only the verified variants of the chart with a blank white pail are replaced.
export function usesLegacyPackaging(url: string) {
  if (!url.startsWith(storageOrigin + publicBucketPath)) return false;
  const objectPath = new URL(url).pathname.slice(publicBucketPath.length);
  return legacyPackaging.has(objectPath);
}

export function updatedPackagingImage(image: ProductImage): ProductImage {
  return usesLegacyPackaging(image.url) ? officialPackagingImage : image;
}
