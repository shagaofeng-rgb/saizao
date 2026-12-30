import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/UiIcons";
import type { SitePhoto } from "@/lib/brand-assets";

export function PageHero({ eyebrow, title, intro, image, cta = true }: {
  eyebrow: string;
  title: string;
  intro: string;
  image: SitePhoto;
  cta?: boolean;
}) {
  const panorama = image.width >= image.height * 2;
  return (
    <section className={`page-hero page-hero-animated${panorama ? " page-hero--panorama" : ""}`}>
      <div className="page-hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{intro}</p>{cta && <Link className="button" href="/request-a-quote">Share Your Brief <ArrowUpRight size={18} /></Link>}</div>
      <div className="page-hero-image">
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} preload quality={85}
          sizes={panorama ? "(max-width: 1050px) 92vw, (max-width: 1440px) 54vw, 760px" : "(max-width: 780px) 92vw, (max-width: 1440px) 44vw, 610px"}
          className="site-photo page-hero-photo" />
      </div>
    </section>
  );
}
