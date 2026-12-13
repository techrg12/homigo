import type { Metadata } from "next";
import CustomButton from "@/components/ui/customButton";
import { getAdminUsers } from "@/lib/services/adminService";

export const metadata: Metadata = {
  title: "Users | Admin | Homigo",
};

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  const params = await searchParams;
  const role = typeof params.role === "string" ? params.role : "";
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const rows = await getAdminUsers(role, q);

  return (
    <section className="flex flex-col gap-4">
      <form className="flex flex-wrap items-center gap-3">
        <select name="role" defaultValue={role} aria-label="Filter by role" className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2 text-sm font-medium">
          <option value="">All roles</option>
          <option value="owner">Owners</option>
          <option value="user">Users</option>
          <option value="admin">Admins</option>
        </select>
        <input type="search" name="q" defaultValue={q} placeholder="Search name or email" aria-label="Search users" className="field-input max-w-65 py-2.5!" />
        <CustomButton type="submit" className="min-h-10 cursor-pointer rounded-full bg-ink px-4 text-sm font-bold text-white">
          Apply
        </CustomButton>
      </form>

      <div className="overflow-x-auto rounded-card bg-white">
        <table className="w-full min-w-150 text-left text-sm">
          <thead className="border-b border-line text-[13px] text-muted">
            <tr>
              {["Name", "Role", "Listings", "Joined"].map((h) => (
                <th key={h} className="px-5 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="border-b border-line last:border-0">
                <td className="px-5 py-4">
                  <div className="font-bold">{u.name}</div>
                  <div className="text-[13px] text-muted">{u.email}</div>
                </td>
                <td className="px-5 py-4 capitalize">{u.role}</td>
                <td className="px-5 py-4">{u.listings}</td>
                <td className="px-5 py-4 text-muted">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(u.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-8 text-center text-muted">No users found.</p>}
      </div>
    </section>
  );
}
