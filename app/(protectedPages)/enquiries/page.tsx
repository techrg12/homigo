import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyArt from "@/components/home/property-art";
import EmptyState from "@/components/ui/empty-state";
import { PhoneIcon } from "@/components/ui/icons";
import { listings } from "@/lib/dummy-data";

export const metadata: Metadata = {
  title: "My enquiries | Homigo",
};

// UI only. Replace with enquiries sent by the logged-in user, and protect this route.
const sent = [
  { id: 1, listingId: 1, message: "Hi, I’m interested in this flat. Is it still available?", time: "Today, 10:42 am", status: "Owner replied" as const },
  { id: 2, listingId: 3, message: "Can I visit this Sunday morning?", time: "Yesterday", status: "Waiting" as const },
  { id: 3, listingId: 5, message: "Is the rent negotiable for an 11-month agreement?", time: "5 days ago", status: "Closed" as const },
];

const statusStyle = {
  "Owner replied": "bg-mint text-brand-dark",
  Waiting: "bg-amber/30 text-[#5a3e05]",
  Closed: "bg-sand text-muted",
};

export default function MyEnquiriesPage() {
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
          {sent.map((e) => {
            const listing = listings.find((l) => l.id === e.listingId);
            if (!listing) return null;
            return (
              <article key={e.id} className="flex flex-wrap gap-4 rounded-card bg-white p-4">
                <div className={`flex h-24 w-28 flex-none items-end justify-center overflow-hidden rounded-2xl ${listing.bg} ${listing.ink}`}>
                  <PropertyArt art={listing.art} className="h-[80%] w-[78%]" />
                </div>
                <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyle[e.status]}`}>{e.status}</span>
                    <span className="text-[13px] text-muted">{e.time}</span>
                  </div>
                  <Link href={`/properties/${listing.id}`} className="font-bold hover:text-brand">
                    {listing.title}
                  </Link>
                  <span className="text-sm text-muted">
                    {listing.location} · {listing.price}
                  </span>
                  <p className="mt-1 rounded-xl bg-sand px-3 py-2 text-sm text-[#33403a]">“{e.message}”</p>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
