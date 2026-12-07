import type { Metadata } from "next";
import Link from "next/link";
import PropertyArt from "@/components/home/property-art";
import StatusPill from "@/components/owner/status-pill";
import ConfirmButton from "@/components/ui/confirm-button";
import { HomeIcon, PinIcon } from "@/components/ui/icons";
import EmptyState from "@/components/ui/empty-state";
import CustomButton from "@/components/ui/customButton";
import { getCurrentUser } from "@/lib/session";
import { getOwnerProperties } from "@/lib/services/propertyService";
import { redirect } from "next/navigation";
import { getPropertyDisplay } from "@/lib/helper/getPropertyDisplay";

export const metadata: Metadata = {
  title: "My listings | Homigo",
};

export default async function OwnerDashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const rows = await getOwnerProperties(user.id);
  const stats = [
    { label: "Active listings", value: String(rows.filter((row) => row.status === "active").length) },
    { label: "Total views", value: rows.reduce((total, row) => total + row.views, 0).toLocaleString("en-IN") },
    { label: "Enquiries", value: String(rows.reduce((total, row) => total + row.enqCount, 0)) },
    { label: "New this week", value: String(rows.filter((row) => row.isNewThisWeek).length) },
  ];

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

      <section className="flex flex-col gap-4">
        {rows.length === 0 && (
          <EmptyState
            icon={<HomeIcon size={28} />}
            title="No listings yet"
            message="Post your first property for free. Buyers and tenants will contact you directly."
            action={{ href: "/post-properties", label: "Post a property" }}
          />
        )}
        {rows.map((listing) => {
          const display = getPropertyDisplay(listing);
          return (
          <article key={listing.id} className="flex flex-wrap items-center gap-5 rounded-card bg-white p-4">
            <div className={`flex h-24 w-32 flex-none items-end justify-center overflow-hidden rounded-2xl ${display.bg} ${display.ink}`}>
              <PropertyArt art={display.art} className="h-[80%] w-[78%]" />
            </div>

            <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={listing.status} />
                <span className="text-[13px] text-muted">
                  Posted {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(listing.createdAt)}
                </span>
              </div>
              <Link href={`/properties/${listing.id}`} className="text-lg font-bold hover:text-brand">
                {listing.title}
              </Link>
              <span className="flex items-center gap-1.5 text-sm text-muted">
                <PinIcon size={16} />
                {listing.locality}, {listing.city} · {display.price}
              </span>
            </div>

            <div className="flex gap-6 text-center">
              <div className="flex flex-col">
                <span className="text-lg font-bold">{listing.views.toLocaleString("en-IN")}</span>
                <span className="text-[13px] text-muted">Views</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">{listing.enqCount}</span>
                <span className="text-[13px] text-muted">Enquiries</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/owner/properties/${listing.id}/edit`}
                className="flex min-h-11 items-center rounded-full border-[1.5px] border-ink px-4 text-sm font-bold"
              >
                Edit
              </Link>
              <CustomButton type="button" className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-line px-4 text-sm font-bold text-muted hover:border-ink hover:text-ink">
                {listing.status === "draft" ? "Publish" : listing.listing_type === "rent" ? "Mark rented" : "Mark sold"}
              </CustomButton>
              <ConfirmButton
                label="Delete"
                title="Delete this listing?"
                message={`“${listing.title}” and all its enquiries will be removed. This can’t be undone.`}
                confirmLabel="Delete listing"
                className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-bold text-danger hover:bg-[#fce8e9]"
              />
            </div>
          </article>
          );
        })}
      </section>
    </>
  );
}
