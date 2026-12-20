import { cache } from "react";
import { publishedPage } from "./public-read-cache";
import "server-only";
import { isSupabaseConfigured, rest } from "@/lib/supabase-server";

export type PublishedItem = {
  id:string; title:string; slug:string; summary?:string; excerpt?:string; content:string;
  cover_url?:string; cover_alt?:string; attachment_url?:string; application?:string; article_type?:string;
  published_at?:string; updated_at?:string; seo_title?:string; seo_description?:string; focus_keywords?:string;
  content_categories?:{name:string}|null;
};

const productFields="id,title,slug,summary,content,cover_url,attachment_url,application,published_at,seo_title,seo_description,content_categories(name)";
const articleFields="id,title,slug,excerpt,content,cover_url,cover_alt,attachment_url,article_type,published_at,updated_at,seo_title,seo_description,focus_keywords,content_categories(name)";

async function list(table:"products"|"articles") {
  if (!isSupabaseConfigured()) return [] as PublishedItem[];
  const fields=table==="products"?productFields:articleFields;
  try {
    return (await rest<PublishedItem[]>(`${table}?select=${fields}&status=eq.published&order=published_at.desc`)).data;
  } catch { return [] as PublishedItem[]; }
}
export const publishedProducts=()=>list("products");
export const publishedArticles = cache(async () => {
  if (!isSupabaseConfigured()) return [];
  try {
    const fields = "id,title,slug,excerpt,cover_url,cover_alt,article_type,content_categories(name)";
    const response = await publishedPage(`articles?select=${fields}&status=eq.published&order=published_at.desc`, false);
    return response.rows as Omit<PublishedItem, "content">[];
  } catch (error) {
    console.error("[news] public index unavailable", { type: error instanceof Error ? error.name : "unknown" });
    return [];
  }
});

export async function publishedArticleSlugs(): Promise<{ slug: string; published_at: string | null; updated_at: string | null }[]> {
  if (!isSupabaseConfigured()) return [];
  const articles: { slug: string; published_at: string | null; updated_at: string | null }[] = [];
  for (let offset = 0; ; offset += 500) {
    const page = (await rest<{ slug: string; published_at: string | null; updated_at: string | null }[]>(`articles?select=slug,published_at,updated_at&status=eq.published&order=published_at.desc,id.desc&limit=500&offset=${offset}`)).data;
    articles.push(...page);
    if (page.length < 500) return articles;
  }
}

async function one(table:"products"|"articles", slug:string) {
  if (!/^[a-z0-9-]{1,120}$/.test(slug)||!isSupabaseConfigured()) return null;
  const fields=table==="products"?productFields:articleFields;
  try {
    return (await rest<PublishedItem[]>(`${table}?select=${fields}&status=eq.published&slug=eq.${slug}&limit=1`)).data[0]??null;
  } catch { return null; }
}
export const publishedProduct=(slug:string)=>one("products",slug);
export const publishedArticle=(slug:string)=>one("articles",slug);
