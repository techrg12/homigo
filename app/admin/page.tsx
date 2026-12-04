import type { Metadata } from "next";
import Link from "next/link";
import { adminReports, adminUsers, listings } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";
import { CheckIcon, ShieldCheckIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Admin | Homigo",
};

const stats = [
  { label: "Total users", value: "1,284" },
  { label: "Active listings", value: "342" },
  { label: "Pending verifications", value: String(adminUsers.filter((u) => u.role === "owner" && !u.verified).length) },
  { label: "Open reports", value: String(adminReports.length) },
];

export default function AdminOverviewPage() {
  const pending = adminUsers.filter((u) => u.role === "owner" && !u.verified);

  return (
    <>
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 rounded-card bg-white p-4 sm:p-5">
            <span className="text-[13px] font-semibold text-muted">{s.label}</span>
            <span className="font-display text-[26px] font-extrabold sm:text-[32px]">{s.value}</span>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-card bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold">Owners waiting for verification</h2>
            <Link href="/admin/users" className="text-sm font-bold text-brand hover:text-brand-dark">
              All users →
            </Link>
          </div>
          {pending.length === 0 && (
            <EmptyState
              icon={<ShieldCheckIcon size={28} />}
              title="No owners waiting"
              message="Every owner who asked for verification has been reviewed."
              className="bg-sand p-8"
            />
          )}
          {pending.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 rounded-field bg-sand p-4">
              <div className="flex min-w-0 flex-col">
                <span className="font-bold">{u.name}</span>
                <span className="text-sm text-muted">
                  {u.email} · {u.listings} listing{u.listings === 1 ? "" : "s"}
                </span>
              </div>
              <div className="flex gap-2">
                <CustomButton type="button" className="min-h-10 cursor-pointer rounded-full bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark">
                  Verify
                </CustomButton>
                <CustomButton type="button" className="min-h-10 cursor-pointer rounded-full border-[1.5px] border-line bg-white px-4 text-sm font-bold text-muted hover:border-ink hover:text-ink">
                  Reject
                </CustomButton>
              </div>
            </div>
          ))}
        </section>

        <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">Reported listings</h2>
          {adminReports.length === 0 && (
            <EmptyState
              icon={<CheckIcon size={28} />}
              title="No open reports"
              message="Listings that users report will show up here for review."
              className="bg-sand p-8"
            />
          )}
          {adminReports.map((r) => {
            const listing = listings.find((l) => l.id === r.listingId);
            return (
              <div key={r.id} className="flex flex-col gap-2 rounded-field border-[1.5px] border-[#f2c4c7] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link href={`/properties/${r.listingId}`} className="font-bold hover:text-brand">
                    {listing?.title}
                  </Link>
                  <span className="text-[13px] text-muted">{r.time}</span>
                </div>
                <p className="text-sm text-[#33403a]">
                  “{r.reason}” — reported by {r.reportedBy}
                </p>
                <div className="flex gap-2">
                  <CustomButton type="button" className="min-h-10 cursor-pointer rounded-full bg-danger px-4 text-sm font-bold text-white">
                    Hide listing
                  </CustomButton>
                  <CustomButton type="button" className="min-h-10 cursor-pointer rounded-full border-[1.5px] border-line px-4 text-sm font-bold text-muted hover:border-ink hover:text-ink">
                    Dismiss
                  </CustomButton>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}
