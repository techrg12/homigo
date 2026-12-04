import type { ReactNode } from "react";
import Link from "next/link";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  message: string;
  action?: { href: string; label: string };
  className?: string;
}

// Shown when a list has nothing in it yet. Pass className="bg-sand p-8" inside white cards.
export default function EmptyState({ icon, title, message, action, className = "bg-white p-12" }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center gap-4 rounded-card text-center ${className}`}>
      <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">{icon}</span>
      <h2 className="font-display text-2xl font-extrabold">{title}</h2>
      <p className="max-w-sm text-muted">{message}</p>
      {action && (
        <Link
          href={action.href}
          className="rounded-full bg-amber px-6 py-3 font-bold text-ink transition hover:brightness-95"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
