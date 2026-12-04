"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { logoutAction } from "@/actions/authActions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import CustomButton from "@/components/ui/customButton";

interface UserMenuProps {
  name: string;
  initials: string;
  links: { href: string; label: string }[];
}

// Desktop account dropdown: keeps the header to one line however many links a role has.
export default function UserMenu({ name, initials, links }: UserMenuProps) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const logoutUser = async () => {
    const res = await logoutAction();
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    router.push("/login");
    router.refresh();
  };

  return (
    <div ref={ref} className="relative">
      <CustomButton
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full py-1 pr-3 pl-1 text-white hover:bg-white/10"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-amber font-display text-sm font-extrabold text-forest">
          {initials}
        </span>
        <span className="max-w-28 truncate font-semibold">{name}</span>
        <svg
          width="16"
          height="16"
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

      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-2 flex w-56 flex-col rounded-field bg-white p-1.5 text-ink shadow-[0_20px_40px_-16px_rgba(14,59,51,0.45)]"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 font-semibold hover:bg-sand"
            >
              {l.label}
            </Link>
          ))}
          <div className="my-1 h-px bg-line" />
          <form>
            <CustomButton
              type="button"
              role="menuitem"
              onClick={logoutUser}
              className="flex min-h-11 w-full cursor-pointer items-center rounded-xl px-3 font-semibold text-danger hover:bg-[#fce8e9]"
            >
              Logout
            </CustomButton>
          </form>
        </div>
      )}
    </div>
  );
}
