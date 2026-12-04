import type { properties } from "@/db/schemas/properties-schema";

type PropertyStatus = typeof properties.$inferSelect.status;

const styles: Record<PropertyStatus, string> = {
  active: "bg-mint text-brand-dark",
  rented: "bg-mist text-[#0d2a45]",
  sold: "bg-lilac text-[#2a1f4d]",
  draft: "bg-sand text-muted",
  hidden: "bg-sand text-muted",
};

export default function StatusPill({ status }: { status: PropertyStatus }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return <span className={`rounded-full px-3 py-1.5 text-[13px] font-bold ${styles[status]}`}>{label}</span>;
}
