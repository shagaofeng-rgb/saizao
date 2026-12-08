import { rest } from "@/lib/supabase-server";
import type { SeaPublication } from "@/lib/sea-publication-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const products: SeaPublication[] = [];
  try {
    const pageSize = 100;
    for (let offset=0;;offset+=pageSize) {
      const {data} = await rest<{payload:SeaPublication}[]>(
        "regional_sea_publications?select=payload,products!inner(status,is_demo)&products.status=eq.published&products.is_demo=eq.false&order=sku&limit="+pageSize+"&offset="+offset,
      );
      products.push(...data.map(row=>row.payload));
      if (data.length < pageSize) break;
    }
    return Response.json({version:1,products},{headers:{"Cache-Control":"no-store"}});
  } catch {
    return Response.json({message:"Catalogue unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
