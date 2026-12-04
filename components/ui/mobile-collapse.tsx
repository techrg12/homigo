"use client";

import { useState } from "react";
import CustomButton from "@/components/ui/customButton";

interface MobileCollapseProps {
  label: string;
  children: React.ReactNode;
}

// Below lg the content hides behind a toggle button; from lg up it's always shown.
export default function MobileCollapse({ label, children }: MobileCollapseProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CustomButton
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-12 cursor-pointer items-center justify-between rounded-field bg-sand px-4 font-bold lg:hidden"
      >
        {label}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </CustomButton>
      <div className={`${open ? "flex" : "hidden"} flex-col lg:flex`}>{children}</div>
    </>
  );
}
