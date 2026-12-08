import { canManageStaff, getAdminSession } from "@/lib/admin-session";
import { requestBodyTooLarge } from "@/lib/request-security";
import { prepareSeaDraft, publishSeaProduct, publicationIsLive, PublicationError, triggerSeaBuild } from "@/lib/sea-publication";

export const dynamic = "force-dynamic";

function isRegionalAdminOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") || new URL(request.url).protocol.slice(0,-1);
  return (host && origin === protocol+"://"+host) || origin === new URL(request.url).origin;
}

export async function POST(request: Request) {
  if (!isRegionalAdminOrigin(request)) return Response.json({message:"请求来源无效。"}, {status:403});
  const session = await getAdminSession();
  if (!session || !canManageStaff(session.role)) return Response.json({message:"请以管理员身份登录。"}, {status:403});
  if (requestBodyTooLarge(request, 24000)) return Response.json({message:"请求内容过长。"}, {status:413});
  try {
    const raw = await request.text();
    if (raw.length > 24000) return Response.json({message:"请求内容过长。"}, {status:413});
    const input = JSON.parse(raw);
    if (input?.action === "draft" && typeof input.slug === "string" && /^[a-z0-9-]{1,120}$/.test(input.slug)) {
      return Response.json({draft:await prepareSeaDraft(input.slug)});
    }
    if (input?.action === "publish") {
      const publication = await publishSeaProduct(input.draft,session.accountId);
      const deployment = await triggerSeaBuild();
      return Response.json({publication:{id:publication.id,revision:publication.revision,updatedAt:publication.updatedAt},deployment});
    }
    if (input?.action === "verify" && typeof input.id === "string" && typeof input.revision === "string") {
      return Response.json({live:await publicationIsLive(input.id,input.revision)});
    }
    return Response.json({message:"操作或产品编号无效。"}, {status:400});
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({message:"请求格式无效。"}, {status:400});
    if (error instanceof PublicationError) return Response.json({message:error.message}, {status:409});
    return Response.json({message:"操作失败。请检查分发数据库连接和编号是否已被其他产品使用。"}, {status:503});
  }
}
