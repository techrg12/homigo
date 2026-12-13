import { getSavedIds } from "@/lib/services/userDataService";
import { getCurrentUser } from "@/lib/session";
import Link from "next/link";
import PropertyCard from "./property-card";
import { getProperties } from "@/lib/services/propertyService";

export default async function FeaturedListings() {

  const listings = await getProperties({ limit: 6 })
  const user = await getCurrentUser();
  const savedIds = await getSavedIds(user?.id);

  return (
    <section className="mx-auto flex w-full max-w-300 flex-col gap-7 px-6 pt-16 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold tracking-[0.08em] text-brand">FRESH THIS WEEK</span>
          <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-[40px]">
            Latest homes
          </h2>
        </div>
        <Link
          href="/properties"
          className="rounded-full border-[1.5px] border-ink px-4.5 py-3 font-bold transition hover:bg-ink hover:text-white"
        >
          View all listings →
        </Link>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
        {listings.map((listing) => (
          <PropertyCard key={listing.id} listing={listing} isSaved={savedIds.includes(listing.id)} signedIn={!!user} />
        ))}
      </div>
    </section>
  );
}
