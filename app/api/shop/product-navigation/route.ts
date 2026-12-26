import { getPublishedProductCategories } from "@/lib/retail-data";

export async function GET() {
  const categories = await getPublishedProductCategories();
  return Response.json(
    { categories },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
