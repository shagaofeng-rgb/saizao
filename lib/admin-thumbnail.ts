export const thumbnailWidth = 240;
export const thumbnailHeight = 180;
const publicBucket = "/storage/v1/object/public/website-media/";
const storageOrigin = "https://pohsefmowgthjskmbkyg.supabase.co";
const thumbnailFolder = "admin-thumbnails/v1/";

export function thumbnailPath(originalPath: string) {
  return `${thumbnailFolder}${originalPath}.webp`;
}

export function originalStoragePath(src: string) {
  try {
    const url = new URL(src);
    if (url.origin !== storageOrigin || url.username || url.password || !url.pathname.startsWith(publicBucket)) return null;
    const key = url.pathname.slice(publicBucket.length);
    if (!key || key.startsWith("admin-thumbnails/") || key.split("/").some(part => !part || /[/\\\x00-\x1f]/.test(decodeURIComponent(part)))) return null;
    return key;
  } catch { return null; }
}

export function thumbnailUrl(src: string) {
  const key = originalStoragePath(src);
  if (key) return `${storageOrigin}${publicBucket}${thumbnailPath(key)}`;
  if (src.startsWith("/images/") && !src.includes("..")) {
    return `/_next/image?url=${encodeURIComponent(src)}&w=256&q=75`;
  }
  return null;
}

export function originalDownloadUrl(src: string, fileName: string) {
  if (!originalStoragePath(src)) return src;
  const url = new URL(src);
  url.searchParams.set("download", fileName);
  return url.href;
}
