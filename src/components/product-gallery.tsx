"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/products";

type ProductGalleryProps = {
  images: ProductImage[];
  productName: string;
};

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <Image
          alt={activeImage.alt}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 55vw"
          src={activeImage.src}
        />
      </div>
      {images.length > 1 ? (
        <div aria-label={`${productName} product images`} className="product-gallery__thumbnails" role="group">
          {images.map((image, index) => (
            <button
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-pressed={activeIndex === index}
              className="product-gallery__thumbnail"
              key={image.src}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image
                alt=""
                fill
                sizes="96px"
                src={image.src}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
