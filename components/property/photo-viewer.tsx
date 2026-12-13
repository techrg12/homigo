"use client";

import { useState } from "react";
import PropertyCover from "./propertyImage";
import type { PropertyArt } from "@/lib/dummy-data";

interface PhotoViewerProps {
  images: { id: string; image_url: string }[];
  title: string;
  art: PropertyArt;
  colors: string;
}

// Click a small photo to see it in the big box.
export default function PhotoViewer({ images, title, art, colors }: PhotoViewerProps) {
  const [selected, setSelected] = useState(0);
  const mainSrc = images[selected]?.image_url ?? null;

  return (
    <section className="flex flex-col gap-3">
      <div className={`relative flex h-80 items-end justify-center overflow-hidden rounded-3xl md:h-105 ${colors}`}>
        <PropertyCover key={mainSrc} art={art} title={title} src={mainSrc} />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1}`}
              className={`relative flex h-20 cursor-pointer items-end justify-center overflow-hidden rounded-2xl md:h-40 ${colors} ${
                index === selected ? "ring-3 ring-brand ring-offset-2" : "opacity-80 hover:opacity-100"
              }`}
            >
              <PropertyCover art={art} title={title} src={image.image_url} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
