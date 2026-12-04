"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

interface EnquiryCardProps {
  owner: { initials: string; name: string; note: string };
}

// UI-only for now; "Send enquiry" will call a Server Action that saves to an enquiries table.
export default function EnquiryCard({ owner }: EnquiryCardProps) {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col gap-4.5 rounded-card bg-forest p-6 text-white">
      <div className="flex items-center gap-3.5">
        <span className="flex size-14 items-center justify-center rounded-full bg-amber font-display text-[22px] font-extrabold text-forest">
          {owner.initials}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[17px] font-bold">{owner.name}</span>
          <span className="text-[13px] text-pale">{owner.note}</span>
        </span>
      </div>

      {sent ? (
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-white/20 bg-white/8 p-5 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-amber text-forest">
            <CheckIcon size={24} strokeWidth={2.6} />
          </span>
          <span className="text-[17px] font-bold">Enquiry sent</span>
          <span className="text-sm text-pale">
            The owner will contact you on your phone number.
          </span>
          <CustomButton
            type="button"
            onClick={() => setSent(false)}
            className="mt-1 min-h-11 cursor-pointer rounded-full border border-white/35 px-4 font-semibold"
          >
            Send another
          </CustomButton>
        </div>
      ) : (
        <form className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Your name
            <input
              type="text"
              placeholder="Full name"
              className="rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Phone
            <input
              type="tel"
              placeholder="10-digit mobile"
              className="rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Message
            <textarea
              rows={3}
              defaultValue="Hi, I’m interested in this flat. Is it still available?"
              className="resize-y rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <CustomButton
            type="button"
            onClick={() => setSent(true)}
            className="min-h-13 cursor-pointer rounded-field bg-amber text-base font-extrabold text-ink transition hover:brightness-95"
          >
            Send enquiry
          </CustomButton>
        </form>
      )}
    </div>
  );
}
