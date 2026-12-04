"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { logoutAction } from "@/actions/authActions";
import { useRouter } from "next/navigation";
import CustomButton from "@/components/ui/customButton";

interface MobileMenuProps {
  links: { href: string; label: string }[];
  greeting?: string;
  ctaHref: string;
}

// Shown below the lg breakpoint; the desktop nav takes over above it.
export default function MobileMenu({
  links,
  greeting,
  ctaHref,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const logoutUser = async() => {
     const res = await logoutAction()
     if(!res.success){
      toast.error(res.message)
      return
     }
     toast.success(res.message)
      router.push("/login")
      router.refresh();
  }

  return (
    <div className="lg:hidden">
      <CustomButton
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-white hover:bg-white/10"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </CustomButton>

      {open && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-40 flex flex-col gap-1 border-t border-white/10 bg-forest px-6 pt-2 pb-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
        >
          {greeting && (
            <span className="py-3 font-semibold text-amber">{greeting}</span>
          )}
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-xl px-3 font-semibold text-white hover:bg-white/10"
            >
              {l.label}
            </Link>
          ))}
          <CustomButton
            type="submit"
            onClick={logoutUser}
            className="flex min-h-12 w-full cursor-pointer items-center rounded-xl px-3 font-semibold text-pale hover:bg-white/10"
          >
            Logout
          </CustomButton>
          <Link
            href={ctaHref}
            onClick={() => setOpen(false)}
            className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-amber font-bold text-ink"
          >
            Post property · Free
          </Link>
        </nav>
      )}
    </div>
  );
}
