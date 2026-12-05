import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/retail/ProductDetailView";
import { emptyProductDetail, type RetailProduct } from "@/lib/retail-types";

// An isolated rendering of one real product while the storage quota affects the live catalog.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Packaging visual review", robots: { index: false, follow: false } };

const packagingUrl = "https://pohsefmowgthjskmbkyg.supabase.co/storage/v1/object/public/website-media/2026-11-28/9d5aea84-4f3e-4b2b-8e0b-01a342c5e1a3-packaging.png";
const coverUrl = "/visual-review/cp1586-cover.webp";
const sample: RetailProduct = {
  id: "a3278d74-6099-42d6-91e5-6429db467ed6",
  slug: "cp1586-green-bellflower-cosmetic-fragrance-oil",
  title: "CP1586 Green Bellflower Fragrance Oil",
  subtitle: "Cosmetic fragrance development",
  badge: null,
  summary: "CP1586 Green Bellflower fragrance oil for cosmetic development. Factory supply, OEM and samples.",
  content: null,
  application: "Cosmetic fragrance development; final formulation testing and product-category suitability confirmation required",
  category_id: null,
  cover_url: coverUrl,
  hero_url: coverUrl,
  gallery: [
    { url: coverUrl, alt: "CP1586 Green Bellflower fragrance oil", width: 750, height: 750 },
    { url: packagingUrl, alt: "Sai Zhao packaging options" },
  ],
  detail: {
    ...emptyProductDetail,
    packagingImage: packagingUrl,
    packagingIntro: "Contact Mia to confirm the actual sample and bulk pack sizes, container types and packaging requirements for your order.",
    descriptionImages: [{ url: packagingUrl, alt: "Sai Zhao packaging options" }],
  },
  attachment_url: null,
  seo_title: null,
  seo_description: null,
  status: "published",
  retail_enabled: false,
  is_demo: false,
  variants: [],
};

export default function PackagingReviewPage() {
  if (process.env.VERCEL_ENV !== "preview") notFound();
  return <ProductDetailView product={sample} />;
}
