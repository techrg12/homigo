"use client";

import { useState } from "react";
import Modal from "./modal";
import CustomButton from "@/components/ui/customButton";

interface ConfirmButtonProps {
  label: string;
  title: string;
  message: string;
  confirmLabel: string;
  className: string;
}

// Button that asks "are you sure?" before a destructive action.
// UI only: wire onConfirm to a Server Action (delete listing, delete account...).
export default function ConfirmButton({ label, title, message, confirmLabel, className }: ConfirmButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CustomButton type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </CustomButton>
      <Modal open={open} onClose={() => setOpen(false)} title={title}>
        <p className="leading-relaxed text-muted">{message}</p>
        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <CustomButton
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-line px-5 font-bold hover:border-ink"
          >
            Cancel
          </CustomButton>
          <CustomButton
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 cursor-pointer rounded-full bg-danger px-5 font-bold text-white"
          >
            {confirmLabel}
          </CustomButton>
        </div>
      </Modal>
    </>
  );
}
