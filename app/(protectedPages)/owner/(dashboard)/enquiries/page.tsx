import type { Metadata } from "next";
import Link from "next/link";
import { PhoneIcon } from "@/components/ui/icons";
import { enquiries, listings } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Enquiries | Homigo",
};

// UI only. Replace with enquiries on the logged-in owner's properties.
const rows = enquiries.map((e) => ({ ...e, listing: listings.find((l) => l.id === e.listingId) }));

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function OwnerEnquiriesPage() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-muted">
          <b className="text-ink">{rows.filter((r) => r.isNew).length} new</b> · {rows.length} total
        </span>
        <label className="flex items-center gap-2 text-sm font-semibold">
          Property
          <select className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2 text-sm font-medium">
            <option>All properties</option>
            {listings.slice(0, 2).map((l) => (
              <option key={l.id}>{l.title}</option>
            ))}
          </select>
        </label>
      </div>

      {rows.length === 0 && (
        <EmptyState
          icon={<PhoneIcon size={28} />}
          title="No enquiries yet"
          message="When someone contacts you about a listing, their name, number and message will show up here."
        />
      )}

      {rows.map((e) => (
        <article key={e.id} className="flex flex-wrap items-start gap-4 rounded-card bg-white p-5">
          <span className="flex size-12 flex-none items-center justify-center rounded-full bg-amber font-display text-lg font-extrabold text-forest">
            {initials(e.name)}
          </span>

          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">{e.name}</span>
              {e.isNew && <span className="rounded-full bg-forest px-2.5 py-1 text-xs font-bold text-white">New</span>}
              <span className="text-[13px] text-muted">{e.time}</span>
            </div>
            {e.listing && (
              <Link href={`/properties/${e.listing.id}`} className="text-sm font-semibold text-brand hover:text-brand-dark">
                {e.listing.title}
              </Link>
            )}
            <p className="leading-relaxed text-[#33403a]">{e.message}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={`tel:+91${e.phone.replace(/\s/g, "")}`}
              className="flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              <PhoneIcon size={16} />
              {e.phone}
            </a>
            <CustomButton type="button" className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-line px-4 text-sm font-bold text-muted hover:border-ink hover:text-ink">
              Mark as read
            </CustomButton>
          </div>
        </article>
      ))}
    </section>
  );
}
