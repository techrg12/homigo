"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { sendEnquiryAction } from "@/actions/enquiryActions";
import { CheckIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

interface EnquiryCardProps {
  owner: { initials: string; name: string; note: string };
  propertyId: string;
  signedIn: boolean;
  isOwn: boolean;
}

export default function EnquiryCard({ owner, propertyId, signedIn, isOwn }: EnquiryCardProps) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSending(true);
    const res = await sendEnquiryAction({
      propertyId,
      name: String(data.get("name")),
      phone: String(data.get("phone")),
      message: String(data.get("message")),
    });
    setSending(false);
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    setSent(true);
  };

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

      {isOwn ? (
        <p className="text-sm text-pale">This is your listing. Enquiries show up in your owner dashboard.</p>
      ) : !signedIn ? (
        <Link href="/login" className="flex min-h-13 items-center justify-center rounded-field bg-amber font-extrabold text-ink">
          Log in to send an enquiry
        </Link>
      ) : sent ? (
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-white/20 bg-white/8 p-5 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-amber text-forest">
            <CheckIcon size={24} strokeWidth={2.6} />
          </span>
          <span className="text-[17px] font-bold">Enquiry sent</span>
          <span className="text-sm text-pale">
            The owner will contact you on your phone number.
          </span>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Your name
            <input
              type="text"
              name="name"
              required
              placeholder="Full name"
              className="rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Phone
            <input
              type="tel"
              name="phone"
              required
              pattern="[0-9]{10}"
              placeholder="10-digit mobile"
              className="rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-pale">
            Message
            <textarea
              name="message"
              required
              rows={3}
              defaultValue="Hi, I’m interested in this property. Is it still available?"
              className="resize-y rounded-xl bg-white px-3.5 py-3.25 text-[15px] text-ink"
            />
          </label>
          <CustomButton
            type="submit"
            disabled={sending}
            className="min-h-13 cursor-pointer rounded-field bg-amber text-base font-extrabold text-ink transition hover:brightness-95"
          >
            {sending ? "Sending..." : "Send enquiry"}
          </CustomButton>
        </form>
      )}
    </div>
  );
}
