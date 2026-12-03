"use client";

import { Toaster } from "sonner";

// Sonner styled with the Homigo palette: dark pill, amber/red accent per type.
// The trailing "!" beats sonner's own [data-styled] selectors.
export default function AppToaster() {
  return (
    <Toaster
      position="top-center"
      gap={10}
      toastOptions={{
        classNames: {
          toast:
            "rounded-field! border-0! bg-ink! px-4! py-3.5! font-sans! text-white! shadow-[0_18px_40px_-16px_rgba(14,59,51,0.55)]!",
          title: "text-[15px]! font-bold!",
          description: "text-[13px]! text-pale!",
          icon: "text-amber!",
          success: "bg-forest! [&_[data-icon]]:text-amber!",
          error: "bg-danger! [&_[data-icon]]:text-white!",
          warning: "bg-amber! text-ink! [&_[data-icon]]:text-ink!",
          info: "bg-ink!",
          actionButton: "rounded-full! bg-amber! font-bold! text-ink!",
          cancelButton: "rounded-full! bg-white/15! font-bold! text-white!",
          closeButton: "border-0! bg-white! text-ink!",
        },
      }}
    />
  );
}
