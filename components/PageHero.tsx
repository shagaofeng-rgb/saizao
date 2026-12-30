import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/UiIcons";

export function PageHero({ eyebrow, title, intro, image, imageAlt = "Sai Zhao fragrance development", cta = true, frame = "cover" }: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt?: string;
  cta?: boolean;
  frame?: "cover" | "laboratory";
}) {
  const laboratory = frame === "laboratory";
  return (
    <section className="page-hero page-hero-animated">
      <div className="page-hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{intro}</p>{cta && <Link className="button" href="/request-a-quote">Share Your Brief <ArrowUpRight size={18} /></Link>}</div>
      <div className={`page-hero-image${laboratory ? " page-hero-image--laboratory" : ""}`}>
        <Image src={image} alt={imageAlt} fill preload quality={85}
          sizes={laboratory ? "(max-width: 780px) 92vw, (max-width: 1440px) 48vw, 690px" : "(max-width: 780px) 110vw, (max-width: 1440px) 62vw, 890px"}
          className="cover-image page-hero-photo" />
      </div>
    </section>
  );
}
