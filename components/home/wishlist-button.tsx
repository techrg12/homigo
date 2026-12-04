"use client";

import { useState } from "react";
import { HeartIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

// UI-only toggle for now; later this will call a Server Action to save to the DB.
export default function WishlistButton({ initial = false }: { initial?: boolean }) {
  const [saved, setSaved] = useState(initial);

  return (
    <CustomButton
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={saved}
      onClick={() => setSaved((s) => !s)}
      className="absolute top-2.5 right-2.5 flex size-11 items-center justify-center rounded-full bg-white transition hover:scale-105"
    >
      <HeartIcon
        size={20}
        className={saved ? "fill-[#e0464e] text-[#e0464e]" : "text-ink"}
      />
    </CustomButton>
  );
}
