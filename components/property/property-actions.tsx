"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setFavoriteAction } from "@/actions/favoriteActions";
import { HeartIcon } from "@/components/ui/icons";
import Modal from "@/components/ui/modal";
import CustomButton from "@/components/ui/customButton";

interface Props {
  title: string;
  propertyId: string;
  initialSaved: boolean;
  signedIn: boolean;
}

const pill = "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-4 font-bold transition";

export default function PropertyActions({ title, propertyId, initialSaved, signedIn }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState(initialSaved);
  const [url, setUrl] = useState("");

  const toggleSave = async () => {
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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy. Select the link and copy it.");
    }
  };

  const text = encodeURIComponent(`${title} ${url}`);

  return (
    <div className="flex gap-2">
      <CustomButton type="button" aria-pressed={saved} onClick={toggleSave} className={`${pill} ${saved ? "border-danger bg-[#fce8e9] text-danger" : "border-ink text-ink"}`}>
        <HeartIcon size={18} className={saved ? "fill-current" : ""} />
        {saved ? "Saved" : "Save"}
      </CustomButton>
      <CustomButton type="button" onClick={() => setUrl(window.location.href)} className={`${pill} border-ink`}>
        Share
      </CustomButton>

      <Modal open={url !== ""} onClose={() => setUrl("")} title="Share this home">
        <p className="text-muted">{title}</p>
        <div className="flex overflow-hidden rounded-field border-[1.5px] border-line">
          <input type="text" readOnly value={url} aria-label="Listing link" className="min-w-0 flex-1 px-4 py-3 text-sm text-muted outline-none" />
          <CustomButton type="button" onClick={copy} className="cursor-pointer bg-ink px-4 text-sm font-bold text-white">
            Copy
          </CustomButton>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center rounded-field bg-sand text-sm font-bold hover:bg-line">
            WhatsApp
          </a>
          <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${text}`} className="flex min-h-11 items-center justify-center rounded-field bg-sand text-sm font-bold hover:bg-line">
            Email
          </a>
        </div>
      </Modal>
    </div>
  );
}
