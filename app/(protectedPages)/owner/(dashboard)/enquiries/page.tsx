import type { Metadata } from "next";
import Link from "next/link";
import { PhoneIcon } from "@/components/ui/icons";
import { redirect } from "next/navigation";
import { markEnquiryReadAction } from "@/actions/enquiryActions";
import { getCurrentUser } from "@/lib/session";
import { getOwnerEnquiries } from "@/lib/services/userDataService";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Enquiries | Homigo",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default async function OwnerEnquiriesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const rows = await getOwnerEnquiries(user.id);

  return (
    <section className="flex flex-col gap-4">
      <span className="text-sm text-muted">
        <b className="text-ink">{rows.filter((r) => !r.isRead).length} new</b> · {rows.length} total
      </span>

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
              {!e.isRead && <span className="rounded-full bg-forest px-2.5 py-1 text-xs font-bold text-white">New</span>}
              <span className="text-[13px] text-muted">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(e.createdAt)}</span>
            </div>
            <Link href={`/properties/${e.propertyId}`} className="text-sm font-semibold text-brand hover:text-brand-dark">
              {e.title}
            </Link>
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
            {!e.isRead && (
              <form action={markEnquiryReadAction}>
                <input type="hidden" name="id" value={e.id} />
                <CustomButton type="submit" className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-line px-4 text-sm font-bold text-muted hover:border-ink hover:text-ink">
                  Mark as read
                </CustomButton>
              </form>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
