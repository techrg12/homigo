import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { removeFavoriteAction } from "@/actions/favoriteActions";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import CustomButton from "@/components/ui/customButton";
import { amenityOptions } from "@/lib/constants";
import { getPropertyDisplay } from "@/lib/helper/getPropertyDisplay";
import { getCurrentUser } from "@/lib/session";
import { getSavedProperties } from "@/lib/services/propertyService";

export const metadata: Metadata = {
  title: "Compare homes | Homigo",
};

export default async function ComparePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  // The 3 most recently saved homes
  const saved = await getSavedProperties(user.id);
  const picked = saved.slice(0, 3);

  const rows = [
    { label: "Price", values: picked.map((l) => getPropertyDisplay(l).price) },
    { label: "Type", values: picked.map((l) => getPropertyDisplay(l).tag) },
    { label: "Bedrooms", values: picked.map((l) => l.bedrooms ?? "—") },
    { label: "Bathrooms", values: picked.map((l) => l.bathrooms ?? "—") },
    { label: "Area", values: picked.map((l) => `${l.area} sqft`) },
    { label: "Floor", values: picked.map((l) => l.floor ?? "—") },
    { label: "Furnishing", values: picked.map((l) => l.furnishing ?? "—") },
    { label: "Facing", values: picked.map((l) => l.facing) },
    ...amenityOptions.map((a) => ({ label: a, values: picked.map((l) => (l.amenities.includes(a) ? "✓" : "—")) })),
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Compare homes</h1>
          <Link href="/saved" className="font-bold text-brand hover:text-brand-dark">← Back to saved homes</Link>
        </div>

        {picked.length === 0 ? (
          <p className="rounded-card bg-white p-8 text-center text-muted">Save a few homes first, then compare them here.</p>
        ) : (
          <div className="overflow-x-auto rounded-card bg-white">
            <table className="w-full min-w-150 table-fixed text-left text-sm">
              <thead>
                <tr className="align-top">
                  <th className="w-40 p-5" />
                  {picked.map((l) => (
                    <th key={l.id} className="p-4">
                      <Link href={`/properties/${l.id}`} className="text-base font-bold hover:text-brand">{l.title}</Link>
                      <div className="text-[13px] font-normal text-muted">{l.locality}, {l.city}</div>
                      <form action={removeFavoriteAction}>
                        <input type="hidden" name="id" value={l.id} />
                        <CustomButton type="submit" className="cursor-pointer text-[13px] font-bold text-danger">Remove</CustomButton>
                      </form>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <th scope="row" className="px-5 py-3 text-[13px] font-semibold text-muted">{r.label}</th>
                    {r.values.map((value, i) => (
                      <td key={i} className="px-4 py-3 font-semibold">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
