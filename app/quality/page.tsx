import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "@/components/UiIcons";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { workshopPhoto } from "@/lib/brand-assets";

export const metadata: Metadata = { title: "Sourcing & Quality", description: "See the quality-minded route Sai Zhao takes from brief through sampling and production discussion.", alternates: { canonical: "/quality" } };
export default function QualityPage() { const steps = ["Define the application and product context", "Establish the scent direction and sample plan", "Review feedback and refine the next sample", "Align on the agreed next production step"]; return <main id="main-content"><SiteHeader /><PageHero eyebrow="SOURCING & QUALITY" title="Quality is a process you can follow." intro="A clear, documented conversation helps keep fragrance development, evaluation and supply planning connected." image={workshopPhoto} /><ScrollReveal className="content-section two-column"><div><h2>Clarity at every handover.</h2></div><div><p>Quality claims, certifications and performance information should always be tied to the specific product, market and documentation available for your project.</p><p>That is why our public site separates a broad capability overview from the project-specific materials supplied during an inquiry.</p></div></ScrollReveal><ScrollReveal className="production-gallery section"><div className="section-heading"><h2>See the working context.</h2></div>
    <PhotoGallery photos={[
      { src: "/images/facility/workshop-production.jpg", alt: "Production area at Sai Zhao", width: 577, height: 423, caption: "Production area" },
      { src: "/images/facility/workshop-storage.jpg", alt: "Material storage area at Sai Zhao", width: 545, height: 493, caption: "Material storage" },
      { src: "/images/facility/workshop-control.jpg", alt: "Production control station at Sai Zhao", width: 548, height: 493, caption: "Production control" },
    ]} />
  </ScrollReveal><ScrollReveal className="timeline-section">{steps.map((step, index) => <article key={step}><span>0{index + 1}</span><h2>{step}</h2><CheckCircle size={23} /></article>)}</ScrollReveal><section className="centered-cta"><h2>Need a quality or documentation discussion for your project?</h2><Link className="button" href="/contact">Contact our team <ArrowRight size={18} /></Link></section><SiteFooter /></main>; }
