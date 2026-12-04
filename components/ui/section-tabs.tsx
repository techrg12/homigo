"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SectionTabsProps {
  label: string;
  tabs: { href: string; label: string }[];
}

// Pill tabs for dashboard sections (owner, admin). Active tab follows the URL.
export default function SectionTabs({ label, tabs }: SectionTabsProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex gap-1 overflow-x-auto rounded-field bg-white p-1">
      {tabs.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-none items-center rounded-xl px-4.5 text-[15px] font-bold transition ${
              active ? "bg-ink text-white" : "text-muted hover:bg-sand"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
