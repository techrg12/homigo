import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import EmptyState from "@/components/ui/empty-state";
import { PhoneIcon } from "@/components/ui/icons";
import { getCurrentUser } from "@/lib/session";
import { getSentEnquiries } from "@/lib/services/userDataService";

export const metadata: Metadata = {
  title: "My enquiries | Homigo",
};

export default async function MyEnquiriesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const sent = await getSentEnquiries(user.id);

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-200 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">My enquiries</h1>
          <p className="text-muted">Homes you’ve contacted. Owners reply on your phone number.</p>
        </div>

        <div className="flex flex-col gap-4">
          {sent.length === 0 && (
            <EmptyState
              icon={<PhoneIcon size={28} />}
              title="No enquiries sent"
              message="Found a home you like? Send the owner an enquiry and track it here."
              action={{ href: "/properties", label: "Browse homes" }}
            />
          )}
          {sent.map((e) => (
            <article key={e.id} className="flex flex-col gap-1.5 rounded-card bg-white p-4">
              <span className="text-[13px] text-muted">
                {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(e.createdAt)} · {e.isRead ? "Seen by owner" : "Waiting"}
              </span>
              <Link href={`/properties/${e.propertyId}`} className="font-bold hover:text-brand">
                {e.title}
              </Link>
              <span className="text-sm text-muted">{e.locality}, {e.city}</span>
              <p className="mt-1 rounded-xl bg-sand px-3 py-2 text-sm text-[#33403a]">“{e.message}”</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
