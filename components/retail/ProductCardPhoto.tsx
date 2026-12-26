import { getImageProps } from "next/image";
import { isLocalProductArtwork } from "@/lib/brand-assets";
import { displayProductImage } from "@/lib/product-media";
import type { ProductImage } from "@/lib/retail-types";

type Props = { src: string; gallery: ProductImage[]; alt: string; sizes: string };

// Both catalog and related cards use the same candidates. Keep Next's encoder,
// format negotiation and validation. The detail gallery has its own full-size set.
const widths = new Set(["384w", "640w", "828w", "1200w"]);

export function ProductCardPhoto({ src, gallery, alt, sizes }: Props) {
  const entry = gallery.find((photo) => photo.url === src);
  const photo = displayProductImage({ ...entry, url: src, alt: entry?.alt || alt });
  const { props } = getImageProps({
    src: photo.url.split("#", 1)[0],
    alt: photo.alt,
    fill: true,
    sizes,
    unoptimized: isLocalProductArtwork(photo.url),
    className: "retail-card-photo",
    style: { maxWidth: photo.width, maxHeight: photo.height, margin: "auto" },
  });
  const candidates = props.srcSet?.split(", ").filter((entry) => widths.has(entry.split(" ").at(-1) ?? ""));
  if (candidates?.length) {
    props.srcSet = candidates.join(", ");
    props.src = candidates.at(-1)!.split(" ")[0];
  }
  // eslint-disable-next-line @next/next/no-img-element -- filtered Next image props
  return <img {...props} alt={photo.alt} />;
}
