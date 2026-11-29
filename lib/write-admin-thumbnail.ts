import "server-only";
import sharp from "sharp";
import { thumbnailHeight, thumbnailPath, thumbnailWidth } from "@/lib/admin-thumbnail";
import { supabaseRequest } from "@/lib/supabase-server";

export async function writeAdminThumbnail(path: string, bytes: Buffer) {
  const thumbnail = await sharp(bytes, { limitInputPixels: 60_000_000 })
    .rotate()
    .resize(thumbnailWidth, thumbnailHeight, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 75 })
    .toBuffer();
  await supabaseRequest(`storage/v1/object/website-media/${thumbnailPath(path)}`, {
    method: "POST",
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable", "x-upsert": "true" },
    body: thumbnail,
  });
}
