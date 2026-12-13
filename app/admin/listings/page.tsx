import type { Metadata } from "next";
import Link from "next/link";
import { setHiddenAction } from "@/actions/adminActions";
import CustomButton from "@/components/ui/customButton";
import { formatPrice } from "@/lib/helper/formatPrice";
import { getAdminListings } from "@/lib/services/adminService";

export const metadata: Metadata = {
  title: "Listings | Admin | Homigo",
};

export default async function AdminListingsPage({ searchParams }: PageProps<"/admin/listings">) {
  const params = await searchParams;
  const status = params.status === "active" || params.status === "hidden" ? params.status : undefined;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const rows = await getAdminListings(status, q);

  return (
    <section className="flex flex-col gap-4">
      <form className="flex flex-wrap items-center gap-3">
        <select name="status" defaultValue={status ?? ""} aria-label="Filter by status" className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2 text-sm font-medium">
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="hidden">Hidden</option>
        </select>
        <input type="search" name="q" defaultValue={q} placeholder="Search by title or owner" aria-label="Search listings" className="field-input max-w-75 py-2.5!" />
        <CustomButton type="submit" className="min-h-10 cursor-pointer rounded-full bg-ink px-4 text-sm font-bold text-white">
          Apply
        </CustomButton>
      </form>

      <div className="overflow-x-auto rounded-card bg-white">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="border-b border-line text-[13px] text-muted">
            <tr>
              {["Listing", "Price", "Owner", "Status", "Action"].map((h) => (
                <th key={h} className="px-5 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-b border-line last:border-0">
                <td className="px-5 py-4">
                  <Link href={`/properties/${l.id}`} className="font-bold hover:text-brand">{l.title}</Link>
                  <div className="text-[13px] text-muted">{l.locality}, {l.city}</div>
                </td>
                <td className="px-5 py-4 font-semibold">{formatPrice(l.price)}</td>
                <td className="px-5 py-4">{l.ownerName}</td>
                <td className="px-5 py-4 capitalize">{l.status}</td>
                <td className="px-5 py-4">
                  {(l.status === "active" || l.status === "hidden") && (
                    <form action={setHiddenAction}>
                      <input type="hidden" name="id" value={l.id} />
                      <input type="hidden" name="hide" value={l.status === "active" ? "yes" : "no"} />
                      <CustomButton type="submit" className="min-h-9 cursor-pointer rounded-full border-[1.5px] border-line px-3 text-[13px] font-bold hover:border-ink">
                        {l.status === "active" ? "Hide" : "Show"}
                      </CustomButton>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-8 text-center text-muted">No listings found.</p>}
      </div>
    </section>
  );
}
