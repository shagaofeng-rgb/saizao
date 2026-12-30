"use client";

import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useState } from "react";
import { isLocalProductArtwork } from "@/lib/brand-assets";
import type { ProductImage } from "@/lib/retail-types";

export function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  if (!active) {
    return <div className="retail-product-gallery retail-product-gallery-empty"><p>Product image unavailable</p></div>;
  }

  const multiple = images.length > 1;
  const step = (amount: number) => setActiveIndex((index) => (index + amount + images.length) % images.length);

  return <div className={multiple ? "retail-product-gallery" : "retail-product-gallery retail-product-gallery-single"} role="group" aria-label="Product image gallery">
    {multiple && <div className="retail-product-thumbnails" role="group" aria-label="Choose product image">
      {images.map((image, index) => <button
        type="button"
        key={`${image.url}-${index}`}
        aria-label={`View image ${index + 1} of ${images.length}`}
        aria-pressed={index === activeIndex}
        onClick={() => setActiveIndex(index)}
      ><Image src={image.url} alt="" fill unoptimized={isLocalProductArtwork(image.url) || process.env.NODE_ENV === "development"} sizes="(max-width: 650px) 72px, 100px" /></button>)}
    </div>}
    <div className="retail-product-view">
      <div className="retail-product-stage">
        <Image
          key={active.url}
          src={active.url}
          alt={active.alt || title}
          fill
          preload={activeIndex === 0}
          unoptimized={isLocalProductArtwork(active.url) || process.env.NODE_ENV === "development"}
          sizes="(max-width: 650px) calc(100vw - 44px), (max-width: 900px) 76vw, 48vw"
          style={{ maxWidth: active.width, maxHeight: active.height, margin: "auto" }}
        />
      </div>
      {multiple && <div className="retail-gallery-controls">
        <button type="button" aria-label="Previous image" onClick={() => step(-1)}><CaretLeft size={19} aria-hidden="true" /></button>
        <span className="retail-product-image-count" aria-live="polite" aria-atomic="true">{activeIndex + 1} / {images.length}</span>
        <button type="button" aria-label="Next image" onClick={() => step(1)}><CaretRight size={19} aria-hidden="true" /></button>
      </div>}
    </div>
  </div>;
}
