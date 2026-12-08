import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyArt from "@/components/home/property-art";
import { CheckIcon, HeartIcon } from "@/components/ui/icons";
import EmptyState from "@/components/ui/empty-state";
import { listings } from "@/lib/dummy-data";
import { amenityOptions } from "@/lib/constants";
import CustomButton from "@/components/ui/customButton";

export const metadata: Metadata = {
  title: "Compare homes | Homigo",
};

// UI only. Selected ids should come from the URL (?ids=1,3,6) or the user's saved homes.
const picked = [listings[0], listings[2], listings[5]];

// Dummy per-home specs until the properties table has these columns.
const specs: Record<number, { floor: string; furnishing: string; facing: string; amenities: string[] }> = {
  1: { floor: "7 of 14", furnishing: "Semi-furnished", facing: "East", amenities: ["Covered parking", "Lift", "Power backup", "Gym", "Swimming pool", "24×7 security"] },
  3: { floor: "Ground + 1", furnishing: "Unfurnished", facing: "North", amenities: ["Covered parking", "Power backup", "Garden"] },
  6: { floor: "4 of 10", furnishing: "Fully furnished", facing: "West", amenities: ["Covered parking", "Lift", "Gym", "24×7 security", "Kids play area"] },
};

export default function ComparePage() {
  const rows: { label: string; values: string[] }[] = [
    { label: "Price", values: picked.map((l) => l.price) },
    { label: "Rate", values: picked.map((l) => l.per) },
    { label: "Type", values: picked.map((l) => l.tag) },
    { label: "Size", values: picked.map((l) => l.specs.join(" · ")) },
    { label: "Floor", values: picked.map((l) => specs[l.id].floor) },
    { label: "Furnishing", values: picked.map((l) => specs[l.id].furnishing) },
    { label: "Facing", values: picked.map((l) => specs[l.id].facing) },
    { label: "Owner verified", values: picked.map((l) => (l.verified ? "Yes" : "No")) },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Compare homes</h1>
            <p className="text-muted">Side by side, so the right one stands out.</p>
          </div>
          <Link href="/saved" className="font-bold text-brand hover:text-brand-dark">
            ← Back to saved homes
          </Link>
        </div>

        {picked.length === 0 ? (
          <EmptyState
            icon={<HeartIcon size={28} />}
            title="Nothing to compare yet"
            message="Save a few homes first, then compare their price, size and amenities side by side."
            action={{ href: "/saved", label: "Go to saved homes" }}
          />
        ) : (
        <>
        <p className="text-[13px] text-muted md:hidden">Swipe sideways to see every home →</p>
        <div className="overflow-x-auto rounded-card bg-white">
          <table className="w-full min-w-200 table-fixed text-left text-sm">
            <thead>
              <tr className="align-top">
                <th className="sticky left-0 z-10 w-40 bg-white p-5" />
                {picked.map((l) => (
                  <th key={l.id} className="p-4 font-normal">
                    <div className="flex flex-col gap-3">
                      <div className={`relative flex h-32 items-end justify-center overflow-hidden rounded-2xl ${l.bg} ${l.ink}`}>
                        <PropertyArt art={l.art} className="h-[78%] w-[70%]" />
                        <CustomButton
                          type="button"
                          aria-label={`Remove ${l.title} from comparison`}
                          className="absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-ink"
                        >
                          ×
                        </CustomButton>
                      </div>
                      <Link href={`/properties/${l.id}`} className="text-base font-bold text-ink hover:text-brand">
                        {l.title}
                      </Link>
                      <span className="text-[13px] text-muted">{l.location}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-line">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-4 text-[13px] font-semibold text-muted">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-4 py-4 ${r.label === "Price" ? "font-display text-xl font-extrabold" : "font-semibold"}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
              {amenityOptions.map((a) => (
                <tr key={a} className="border-t border-line">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-3 text-[13px] font-semibold text-muted">
                    {a}
                  </th>
                  {picked.map((l) => (
                    <td key={l.id} className="px-4 py-3">
                      {specs[l.id].amenities.includes(a) ? (
                        <span className="flex size-6 items-center justify-center rounded-full bg-mint text-brand" aria-label="Yes">
                          <CheckIcon size={14} strokeWidth={3} />
                        </span>
                      ) : (
                        <span className="text-muted" aria-label="No">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
        )}
      </main>
      <Footer />
    </>
  );
}
