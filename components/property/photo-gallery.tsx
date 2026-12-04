"use client";

import { useState } from "react";
import Modal from "@/components/ui/modal";
import CustomButton from "@/components/ui/customButton";

// Coloured placeholders until real photo URLs come from property_images.
const photos = [
  { label: "Building exterior", tile: "bg-amber text-forest" },
  { label: "Living room", tile: "bg-sage text-forest" },
  { label: "Kitchen", tile: "bg-clay text-[#3a1a0e]" },
  { label: "Master bedroom", tile: "bg-lilac text-[#2a1f4d]" },
  { label: "Second bedroom", tile: "bg-mist text-[#0d2a45]" },
  { label: "Bathroom", tile: "bg-peach text-[#4a1f0d]" },
  { label: "Balcony view", tile: "bg-mint text-brand-dark" },
  { label: "Clubhouse", tile: "bg-sage text-forest" },
  { label: "Parking", tile: "bg-sand text-muted" },
  { label: "Floor plan", tile: "bg-amber text-forest" },
  { label: "Garden", tile: "bg-mint text-brand-dark" },
  { label: "Entrance lobby", tile: "bg-lilac text-[#2a1f4d]" },
];

export default function PhotoGallery({ moreCount }: { moreCount: number }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const current = photos[index];

  const go = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);

  return (
    <>
      <CustomButton
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-40 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-3xl bg-forest text-white md:h-auto"
      >
        <span className="font-display text-[28px] font-extrabold">+{moreCount}</span>
        <span className="text-sm font-semibold text-pale">View all photos</span>
      </CustomButton>

      <Modal open={open} onClose={() => setOpen(false)} title="All photos" size="lg">
        <div className="relative">
          <div className={`flex aspect-video items-center justify-center rounded-2xl text-xl font-bold ${current.tile}`}>
            {current.label}
          </div>
          <CustomButton
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow"
          >
            ‹
          </CustomButton>
          <CustomButton
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow"
          >
            ›
          </CustomButton>
          <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold">
            {index + 1} / {photos.length}
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <CustomButton
              key={p.label}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.label}`}
              aria-current={i === index}
              className={`flex h-16 w-24 flex-none cursor-pointer items-center justify-center rounded-xl px-1 text-center text-[11px] font-bold ${p.tile} ${
                i === index ? "ring-3 ring-brand ring-offset-2" : "opacity-70 hover:opacity-100"
              }`}
            >
              {p.label}
            </CustomButton>
          ))}
        </div>
      </Modal>
    </>
  );
}
