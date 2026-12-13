import type { Metadata } from "next";
import { getAdminStats } from "@/lib/services/adminService";

export const metadata: Metadata = {
  title: "Admin | Homigo",
};

export default async function AdminOverviewPage() {
  const totals = await getAdminStats();
  const stats = [
    { label: "Total users", value: totals.users },
    { label: "Active listings", value: totals.active },
    { label: "Hidden listings", value: totals.hidden },
    { label: "Enquiries", value: totals.enquiries },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1 rounded-card bg-white p-4 sm:p-5">
          <span className="text-[13px] font-semibold text-muted">{s.label}</span>
          <span className="font-display text-[26px] font-extrabold sm:text-[32px]">{s.value}</span>
        </div>
      ))}
    </section>
  );
}
