import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-data";
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }], sitemap: [`${siteUrl}/sitemap.xml`, "https://www.szxj6899.com/industry-news-map.xml"], host: siteUrl }; }
