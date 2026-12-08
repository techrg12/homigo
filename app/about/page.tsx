import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/site/static-page";
import { CheckIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About | Homigo",
};

const values = [
  { title: "Zero brokerage", body: "Buyers and tenants talk to owners directly. No middlemen, no commission." },
  { title: "Verified owners", body: "We check owner details before a listing gets the “Owner verified” badge." },
  { title: "List in minutes", body: "Add photos, set a price and start getting enquiries the same day — free." },
];

export default function AboutPage() {
  return (
    <StaticPage
      eyebrow="About us"
      title="Homes, direct from owners."
      intro="Homigo connects people looking for a home with the people who own one — without brokers in between."
    >
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {values.map((v) => (
          <div key={v.title} className="flex flex-col gap-3 rounded-card bg-white p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-mint text-brand">
              <CheckIcon size={20} strokeWidth={2.6} />
            </span>
            <h2 className="font-display text-xl font-extrabold">{v.title}</h2>
            <p className="text-muted">{v.body}</p>
          </div>
        ))}
      </div>

      <section className="flex flex-col gap-3 rounded-card bg-white p-6">
        <h2 className="font-display text-2xl font-extrabold">Our story</h2>
        <p className="leading-[1.7] text-[#33403a]">
          Homigo started in Pune in 2026, when finding a flat meant paying a month’s rent as brokerage and chasing listings that were already gone. We built a place where owners list for free and talk to buyers and tenants directly. We’re a small team of developers and designers who have all rented, moved and hunted for homes ourselves, and we want the next search to be easier than ours was.
        </p>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-amber p-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-2xl font-extrabold">Own a property?</h2>
          <p className="text-[#3a2a05]">List it free and reach genuine buyers and tenants.</p>
        </div>
        <Link href="/post-properties" className="rounded-full bg-ink px-6 py-3.5 font-bold text-white hover:bg-forest">
          Post your property →
        </Link>
      </section>
    </StaticPage>
  );
}
