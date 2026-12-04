import type { Metadata } from "next";
import Link from "next/link";
import ConfirmButton from "@/components/ui/confirm-button";
import { listings } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";
import { HomeIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Listings | Admin | Homigo",
};

const filters = ["All", "Active", "Hidden", "Reported"];

export default function AdminListingsPage() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((f, i) => (
            <CustomButton
              key={f}
              type="button"
              aria-pressed={i === 0}
              className={`min-h-10 cursor-pointer rounded-full px-4 text-sm font-bold ${i === 0 ? "bg-ink text-white" : "bg-white text-muted hover:text-ink"}`}
            >
              {f}
            </CustomButton>
          ))}
        </div>
        <input type="search" placeholder="Search by title or owner" aria-label="Search listings" className="field-input max-w-75 py-2.5!" />
      </div>

      {listings.length === 0 ? (
        <EmptyState
          icon={<HomeIcon size={28} />}
          title="No listings found"
          message="Nothing matches this filter yet. Try another filter or search."
        />
      ) : (
      <>
      <p className="text-[13px] text-muted lg:hidden">Swipe the table sideways to see all columns →</p>
      <div className="overflow-x-auto rounded-card bg-white">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="border-b border-line text-[13px] text-muted">
            <tr>
              <th className="px-5 py-4 font-semibold">Listing</th>
              <th className="px-5 py-4 font-semibold">Type</th>
              <th className="px-5 py-4 font-semibold">Price</th>
              <th className="px-5 py-4 font-semibold">Owner</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((l) => (
              <tr key={l.id} className="border-b border-line last:border-0">
                <td className="px-5 py-4">
                  <Link href={`/properties/${l.id}`} className="font-bold hover:text-brand">
                    {l.title}
                  </Link>
                  <div className="text-[13px] text-muted">{l.location}</div>
                </td>
                <td className="px-5 py-4">{l.tag}</td>
                <td className="px-5 py-4 font-semibold">{l.price}</td>
                <td className="px-5 py-4">{l.verified ? "✓ Verified" : "Not verified"}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-brand-dark">Active</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <CustomButton type="button" className="min-h-9 cursor-pointer rounded-full border-[1.5px] border-line px-3 text-[13px] font-bold hover:border-ink">
                      Hide
                    </CustomButton>
                    <ConfirmButton
                      label="Delete"
                      title="Delete this listing?"
                      message={`“${l.title}” will be removed for everyone. The owner will be notified.`}
                      confirmLabel="Delete listing"
                      className="min-h-9 cursor-pointer rounded-full px-3 text-[13px] font-bold text-danger hover:bg-[#fce8e9]"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>
      )}
    </section>
  );
}
