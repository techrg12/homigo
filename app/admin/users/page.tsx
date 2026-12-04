import type { Metadata } from "next";
import { adminUsers } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";
import { SearchIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Users | Admin | Homigo",
};

const roleStyle: Record<string, string> = {
  owner: "bg-amber/30 text-[#5a3e05]",
  user: "bg-sand text-muted",
  admin: "bg-ink text-white",
};

export default function AdminUsersPage() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-muted">{adminUsers.length} users</span>
        <div className="flex flex-wrap gap-2">
          <select aria-label="Filter by role" className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2 text-sm font-medium">
            <option>All roles</option>
            <option>Owners</option>
            <option>Users</option>
            <option>Admins</option>
          </select>
          <input type="search" placeholder="Search name or email" aria-label="Search users" className="field-input max-w-65 py-2.5!" />
        </div>
      </div>

      {adminUsers.length === 0 ? (
        <EmptyState
          icon={<SearchIcon size={28} />}
          title="No users found"
          message="Nobody matches this role or search. Try changing the filter."
        />
      ) : (
      <>
      <p className="text-[13px] text-muted lg:hidden">Swipe the table sideways to see all columns →</p>
      <div className="overflow-x-auto rounded-card bg-white">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="border-b border-line text-[13px] text-muted">
            <tr>
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Role</th>
              <th className="px-5 py-4 font-semibold">Owner verified</th>
              <th className="px-5 py-4 font-semibold">Listings</th>
              <th className="px-5 py-4 font-semibold">Joined</th>
              <th className="px-5 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {adminUsers.map((u) => (
              <tr key={u.id} className="border-b border-line last:border-0">
                <td className="px-5 py-4">
                  <div className="font-bold">{u.name}</div>
                  <div className="text-[13px] text-muted">{u.email}</div>
                </td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${roleStyle[u.role]}`}>{u.role}</span>
                </td>
                <td className="px-5 py-4">{u.role !== "owner" ? "—" : u.verified ? "✓ Verified" : "Pending"}</td>
                <td className="px-5 py-4">{u.listings}</td>
                <td className="px-5 py-4 text-muted">{u.joined}</td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    {u.role === "owner" && !u.verified && (
                      <CustomButton type="button" className="min-h-9 cursor-pointer rounded-full bg-brand px-3 text-[13px] font-bold text-white hover:bg-brand-dark">
                        Verify
                      </CustomButton>
                    )}
                    <CustomButton type="button" className="min-h-9 cursor-pointer rounded-full border-[1.5px] border-line px-3 text-[13px] font-bold hover:border-ink">
                      Ban
                    </CustomButton>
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
