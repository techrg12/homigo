"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setFavoriteAction } from "@/actions/favoriteActions";
import { HeartIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

interface Props {
  propertyId: string;
  initial: boolean;
  signedIn: boolean;
}

export default function WishlistButton({ propertyId, initial, signedIn }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);

  const toggle = async () => {
    if (!signedIn) {
      router.push("/login");
      return;
    }
    const next = !saved;
    setSaved(next);
    const res = await setFavoriteAction(propertyId, next);
    if (!res.success) {
      setSaved(!next);
      toast.error("Could not update saved homes");
    }
  };

  return (
    <CustomButton
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={saved}
      onClick={toggle}
      className="absolute top-2.5 right-2.5 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white transition hover:scale-105"
    >
      <HeartIcon size={20} className={saved ? "fill-[#e0464e] text-[#e0464e]" : "text-ink"} />
    </CustomButton>
  );
}
