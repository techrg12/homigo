"use client";

import { useState } from "react";
import { HeartIcon } from "@/components/ui/icons";
import Modal from "@/components/ui/modal";
import CustomButton from "@/components/ui/customButton";

// UI only for now; Save will call a Server Action, and the share options need real URLs.
export default function PropertyActions({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div className="flex gap-2">
      <CustomButton
        type="button"
        aria-pressed={saved}
        onClick={() => setSaved((s) => !s)}
        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-4 font-bold transition ${
          saved ? "border-danger bg-[#fce8e9] text-danger" : "border-ink text-ink"
        }`}
      >
        <HeartIcon size={18} className={saved ? "fill-current" : ""} />
        {saved ? "Saved" : "Save"}
      </CustomButton>
      <CustomButton
        type="button"
        onClick={() => setShareOpen(true)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-ink px-4 font-bold"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Share
      </CustomButton>

      <Modal open={shareOpen} onClose={() => setShareOpen(false)} title="Share this home">
        <p className="text-muted">{title}</p>
        <div className="flex overflow-hidden rounded-field border-[1.5px] border-line">
          <input
            type="text"
            readOnly
            value="https://homigo.example/properties/1"
            aria-label="Listing link"
            className="min-w-0 flex-1 px-4 py-3 text-sm text-muted outline-none"
          />
          <CustomButton type="button" className="cursor-pointer bg-ink px-4 text-sm font-bold text-white">
            Copy
          </CustomButton>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["WhatsApp", "Email", "SMS"].map((channel) => (
            <CustomButton
              key={channel}
              type="button"
              className="min-h-11 cursor-pointer rounded-field bg-sand text-sm font-bold hover:bg-line"
            >
              {channel}
            </CustomButton>
          ))}
        </div>
      </Modal>
    </div>
  );
}
