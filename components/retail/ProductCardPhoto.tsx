import Image from "next/image";
import { isLocalProductArtwork } from "@/lib/brand-assets";
import { displayProductImage } from "@/lib/product-media";
import type { ProductImage } from "@/lib/retail-types";

type Props = { src: string; gallery: ProductImage[]; alt: string; sizes: string };

export function ProductCardPhoto({ src, gallery, alt, sizes }: Props) {
  const entry = gallery.find((photo) => photo.url === src);
  const photo = displayProductImage({ ...entry, url: src, alt: entry?.alt || alt });
  return (
    <Image
      src={photo.url}
      alt={photo.alt}
      fill
      sizes={sizes}
      unoptimized={isLocalProductArtwork(photo.url)}
      className="retail-card-photo"
      style={{ maxWidth: photo.width, maxHeight: photo.height, margin: "auto" }}
    />
  );
}
