import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/UiIcons";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { exhibitionPhoto } from "@/lib/brand-assets";

export const metadata: Metadata = { title: "Global Markets", description: "Begin a fragrance development conversation for your target market and application.", alternates: { canonical: "/markets" } };
export default function MarketsPage() { return <main id="main-content"><SiteHeader /><section className="listing-hero listing-hero--visual market-listing-hero"><div className="listing-hero-copy"><p className="eyebrow">GLOBAL MARKETS</p><h1>Designed for conversations that cross borders.</h1><p className="lead">Tell us your intended market early so the project discussion can begin with the context that matters.</p></div><figure className="market-hero-map"><Image src="/images/global-market-map.png" alt="Stylized dotted global map" fill sizes="(max-width: 780px) 100vw, 46vw" preload /></figure></section><ScrollReveal className="market-story section"><div><h2>Application, market, sample, next step.</h2></div><div><p>Every market and product route has a different set of questions. Our inquiry structure makes space for the details that help a project move forward.</p><Link className="text-link" href="/request-a-quote">Tell us about your market <ArrowRight size={17} /></Link></div></ScrollReveal><ScrollReveal className="event-gallery section"><div className="section-heading"><h2>Conversations that continue beyond the screen.</h2><p>Our event photography provides a direct view of how Sai Zhao presents its fragrance work in person.</p></div>
    <PhotoGallery photos={[
      { src: "/images/facility/trade-show-01.jpg", alt: "Sai Zhao exhibition booth at an industry event", width: 1018, height: 751 },
      { src: "/images/facility/trade-show-02.jpg", alt: "Sai Zhao exhibition stand", width: 1013, height: 749 },
      exhibitionPhoto,
    ]} />
  </ScrollReveal><ScrollReveal className="feature-band"><div><h3>Target market</h3><p>Where will the product be introduced?</p></div><div><h3>Product route</h3><p>What kind of finished product is being developed?</p></div><div><h3>Project timing</h3><p>What does the sample and launch schedule need to support?</p></div></ScrollReveal><SiteFooter /></main>; }
