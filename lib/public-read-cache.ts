import "server-only";
import { unstable_cache } from "next/cache";
import { rest } from "@/lib/supabase-server";

// Never cache Supabase response headers, session state, variants, stock or prices.
// Only call from public GET loaders with a fixed field list and publication filter.
export const publishedPage = unstable_cache(async (path: string, exact: boolean) => {
  const [table, query] = path.split("?");
  const params = new URLSearchParams(query);
  const allowed = (table === "products" && params.get("status") === "eq.published" && params.get("is_demo") === "eq.false")
    || (table === "articles" && params.get("status") === "eq.published")
    || (table === "content_categories" && params.get("is_enabled") === "eq.true" && params.get("deleted_at") === "is.null");
  if (!allowed) throw new Error("Expected a published page");
  const result = await rest<unknown[]>(path, exact ? { headers: { Prefer: "count=exact" } } : {});
  return { rows: result.data, total: result.response.headers.get("content-range")?.split("/")[1] ?? null };
}, ["public-catalog-v1", process.env.VERCEL_DEPLOYMENT_ID || "local"], {
  revalidate: 300, tags: ["published-catalog"],
});
