import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/UiIcons";
import type { SitePhoto } from "@/lib/brand-assets";

type GalleryPhoto = SitePhoto & (
  | { href: string; caption: string }
  | { href?: never; caption?: string }
);

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <div className="photo-gallery">
      {photos.map(({ src, alt, width, height, caption, href }) => {
        // Equal heights in a row, with each photo getting its own share of the width.
        const style = { flexGrow: width / height };
        const photo = (
          <Image src={src} alt={alt} width={width} height={height}
            sizes="(max-width: 780px) calc(100vw - 44px), (max-width: 1440px) 38vw, 550px"
            className="site-photo" quality={85} />
        );

        if (href) {
          return (
            <Link className="showcase-card" key={src} href={href} style={style}>
              {photo}
              <span>{caption}<ArrowRight size={17} aria-hidden="true" /></span>
            </Link>
          );
        }
        return (
          <figure key={src} style={style}>
            {photo}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}
