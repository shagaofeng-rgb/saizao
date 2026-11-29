import { getAdminSession } from "@/lib/admin-session";
import { originalStoragePath } from "@/lib/admin-thumbnail";
import { rest, supabaseRequest, supabaseUrl } from "@/lib/supabase-server";
import { writeAdminThumbnail } from "@/lib/write-admin-thumbnail";

// Old uploads can acquire a preview from the same bytes the operator explicitly opens.
export async function GET(request: Request) {
  if (!await getAdminSession()) return new Response(null, { status: 401 });
  const src = new URL(request.url).searchParams.get("src") || "";
  const path = originalStoragePath(src);
  if (!path) return new Response(null, { status: 400 });
  try {
    const original = `${supabaseUrl()}/storage/v1/object/public/website-media/${path}`;
    const { data } = await rest<{ mime_type: string; byte_size: number }[]>(
      `media_assets?select=mime_type,byte_size&public_url=eq.${encodeURIComponent(original)}&asset_kind=eq.image&deleted_at=is.null&limit=1`
    );
    const asset = data[0];
    if (!asset) return new Response(null, { status: 404 });
    const maxBytes = 4 * 1024 * 1024;
    if (asset.byte_size > maxBytes) return Response.redirect(original);
    const response = await supabaseRequest(`storage/v1/object/public/website-media/${path}`);
    if (Number(response.headers.get("content-length")) > maxBytes) {
      await response.body?.cancel();
      return Response.redirect(original);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length <= maxBytes) {
      await writeAdminThumbnail(path, bytes).catch(() => undefined);
    }
    return new Response(bytes, { headers: { "Content-Type": asset.mime_type, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
  } catch { return new Response("原图暂时无法读取，请重试。", { status: 503 }); }
}
