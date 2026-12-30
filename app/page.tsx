import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle, Flask, GlobeHemisphereWest, Sparkle } from "@/components/UiIcons";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollReveal } from "@/components/ScrollReveal";
import { applicationImageAlt, applications } from "@/lib/site-data";
import { laboratoryPhoto } from "@/lib/brand-assets";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <><SiteHeader /><main id="main-content">
    <section className="hero">
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">FRAGRANCE DEVELOPMENT AND MANUFACTURING</p>
          <h1>Formulas<br />with feeling.</h1>
          <p className="lead">Fragrance oils for perfume, candles, diffusers and home care. We work with brands on samples, formulation and production.</p>
          <div className="hero-actions">
            <Link className="button" href="/request-a-quote">Request a quote <ArrowUpRight size={18} /></Link>
            <Link className="text-link" href="/products">Browse fragrance oils <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <Image
            src="/images/hero-fragrance-still-life.jpg"
            alt="Amber fragrance bottles, aromatic botanicals and citrus in a warm studio"
            fill
            preload
            quality={85}
            sizes="(max-width: 780px) calc(118vw - 48px), (max-width: 1440px) 68vw, 970px"
            className="cover-image"
          />
        </div>
        <ul className="proof-row" aria-label="Fragrance services">
          <li><Sparkle size={21} aria-hidden="true" />Custom fragrance development</li>
          <li><Flask size={21} aria-hidden="true" />Sampling &amp; refinement</li>
          <li><CheckCircle size={21} aria-hidden="true" />Production planning</li>
          <li><GlobeHemisphereWest size={21} aria-hidden="true" />International project support</li>
        </ul>
      </div>
    </section>
    <section className="applications section"><ScrollReveal className="section-intro"><h2>Scents that bring products to life.</h2><p>Explore a clear application-led route into custom fragrance development.</p><Link className="text-link" href="/applications">View all applications <ArrowRight size={17} /></Link></ScrollReveal><div className="application-grid">{applications.map(({ title, description, image, slug }, index) => <ScrollReveal key={slug} delay={index * 80}><article className="application-card"><Link href={`/applications/${slug}`}><Image src={image} alt={applicationImageAlt(title)} width={700} height={700} sizes="(max-width: 560px) 100vw, (max-width: 780px) 50vw, (max-width: 1050px) 25vw, 18vw" className="card-image" /></Link><div className="application-card-copy"><h3>{title}</h3><p>{description}</p><Link href={`/applications/${slug}`}>Explore application <ArrowRight size={15} /></Link></div></article></ScrollReveal>)}</div></section>
    <ScrollReveal as="section" className="process-section section"><div className="process-image laboratory-photo"><Image src={laboratoryPhoto.src} alt={laboratoryPhoto.alt} fill quality={85} sizes="(max-width: 780px) 92vw, 42vw" className="cover-image" /></div><div className="process-copy"><h2>Your vision.<br />Our expertise.</h2><p>From first inspiration to a production-ready formula, each stage keeps your application and brand direction in view.</p><ol className="process-list"><li><span aria-hidden="true">01</span><div><h3>Brief & Insight</h3><p>Share the application, market and desired scent direction.</p></div></li><li><span aria-hidden="true">02</span><div><h3>Concept & Direction</h3><p>Develop an initial direction around your brief.</p></div></li><li><span aria-hidden="true">03</span><div><h3>Sampling & Refinement</h3><p>Evaluate and adjust the concept together.</p></div></li><li><span aria-hidden="true">04</span><div><h3>Scale & Delivery</h3><p>Prepare the agreed formula for the next production step.</p></div></li></ol><Link className="text-link" href="/capabilities">Explore capabilities <ArrowRight size={17} /></Link></div></ScrollReveal>
    <ScrollReveal as="section" className="quality section"><div className="quality-copy"><h2>Built on quality.<br />Delivered with care.</h2><p>Quality starts with a clear brief, thoughtful formulation and a disciplined route from sample to supply.</p><ul><li><CheckCircle size={18} weight="fill" />Application-conscious development</li><li><CheckCircle size={18} weight="fill" />Sample refinement before scale-up</li><li><CheckCircle size={18} weight="fill" />Factory-led production communication</li></ul><Link className="text-link text-link-light" href="/quality">Explore our approach <ArrowRight size={17} /></Link></div><div className="quality-image"><Image src="/images/facility/workshop-panorama.jpg" alt="Panoramic view of the Sai Zhao production workshop" fill quality={85} sizes="(max-width: 780px) 125vw, 78vw" className="cover-image" /></div></ScrollReveal>
    <section className="company-showcase section"><ScrollReveal className="section-heading"><h2>Closer to the work.</h2></ScrollReveal><ScrollReveal className="company-showcase-grid"><Link className="showcase-card showcase-campus" href="/about"><Image src="/images/facility/factory-campus.jpg" alt="Sai Zhao factory campus" fill sizes="(max-width: 800px) 100vw, 55vw" className="cover-image" /><span>Factory campus <ArrowRight size={17} /></span></Link><div className="showcase-stack"><Link className="showcase-card" href="/capabilities"><Image src="/images/facility/office-panorama.jpg" alt="Sai Zhao office team environment" fill sizes="(max-width: 800px) 100vw, 32vw" className="cover-image" /><span>Project coordination <ArrowRight size={17} /></span></Link><Link className="showcase-card" href="/markets"><Image src="/images/facility/trade-show-03.jpg" alt="Sai Zhao at an industry trade show" fill sizes="(max-width: 800px) 100vw, 32vw" className="cover-image" /><span>Industry events <ArrowRight size={17} /></span></Link></div></ScrollReveal></section>
    <ScrollReveal as="section" className="markets section"><div className="markets-copy"><h2>A partner for brands building scent-led products.</h2><p>We structure each project around the application, desired market, sample process and next production step.</p><Link href="/markets" className="text-link">Explore markets <ArrowRight size={17} /></Link></div><div className="map-wrap"><Image src="/images/global-market-map.png" alt="Stylized global market map" width={1600} height={900} sizes="(max-width: 780px) 100vw, 46vw" className="map-image" /></div><aside className="brief-card"><h2>Share your brief with our team.</h2><p>Tell us what you are creating. We will route your request to the right next step.</p><Link className="button" href="/request-a-quote">Start your brief <ArrowUpRight size={18} /></Link></aside></ScrollReveal>
  </main><SiteFooter /></>;
}
