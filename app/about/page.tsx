import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "@/components/UiIcons";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { campusPhoto, entrancePhoto, laboratoryPhoto, officePhoto } from "@/lib/brand-assets";

export const metadata: Metadata = { title: "About", description: "Learn about Zhejiang Sai Zhao Flavor And Fragrance Co., Ltd.", alternates: { canonical: "/about" } };
export default function AboutPage() { return <main id="main-content"><SiteHeader /><PageHero eyebrow="ABOUT SAI ZHAO" title="A fragrance partner built for product makers." intro="Zhejiang Sai Zhao Flavor And Fragrance Co., Ltd. brings product, fragrance direction and manufacturing conversation into one clearer route." image={campusPhoto} /><ScrollReveal className="content-section two-column"><div><h2>Listen first. Develop with intention.</h2></div><div><p>We work from the product brief outward: what is being made, who it is for, where it will be used and what the scent should help it become.</p><p>That approach keeps communication practical—from an initial direction through sampling and the next production discussion.</p><Link className="text-link" href="/request-a-quote">Share your project <ArrowRight size={17} /></Link></div></ScrollReveal><ScrollReveal className="feature-band"><div><CheckCircle size={26} weight="light" /><h3>Application-first</h3><p>Start with the real product context, not a generic fragrance list.</p></div><div><CheckCircle size={26} weight="light" /><h3>Factory-connected</h3><p>Keep development and manufacturing conversation close together.</p></div><div><CheckCircle size={26} weight="light" /><h3>Built for dialogue</h3><p>Use samples and feedback to establish the next step.</p></div></ScrollReveal><ScrollReveal className="facility-gallery section"><div className="section-heading"><h2>Space for development, coordination and production.</h2></div>
    <PhotoGallery photos={[
      { ...entrancePhoto, caption: "Factory entrance" },
      { ...officePhoto, caption: "Office & project coordination" },
      { ...laboratoryPhoto, caption: "Fragrance laboratory" },
    ]} />
  </ScrollReveal><SiteFooter /></main>; }
