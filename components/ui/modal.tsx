"use client";

import { useEffect, useRef } from "react";
import CustomButton from "@/components/ui/customButton";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "lg";
}

// Native <dialog>: Esc closes it, focus is trapped, and the page behind is inert.
export default function Modal({ open, onClose, title, children, size = "sm" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop (outside the panel) closes the modal.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="modal-title"
      className={`m-auto w-[calc(100%-32px)] rounded-card bg-white p-0 text-ink backdrop:bg-ink/60 ${
        size === "lg" ? "max-w-240" : "max-w-110"
      }`}
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="modal-title" className="font-display text-2xl font-extrabold">
            {title}
          </h2>
          <CustomButton
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-full bg-sand hover:bg-line"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </CustomButton>
        </div>
        {children}
      </div>
    </dialog>
  );
}
