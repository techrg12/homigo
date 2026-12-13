import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyCard from "@/components/home/property-card";
import { HeartIcon } from "@/components/ui/icons";
import EmptyState from "@/components/ui/empty-state";
import { getCurrentUser } from "@/lib/session";
import { getSavedProperties } from "@/lib/services/propertyService";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Saved homes | Homigo",
};

export default async function SavedPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const saved = await getSavedProperties(user.id);
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Saved homes</h1>
            <p className="text-muted">{saved.length} homes on your shortlist</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/compare" className="font-bold text-brand hover:text-brand-dark">
              Compare saved homes
            </Link>
            <Link href="/properties" className="font-bold text-brand hover:text-brand-dark">
              Browse more homes →
            </Link>
          </div>
        </div>

        {saved.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
            {saved.map((l) => (
              <PropertyCard key={l.id} listing={l} isSaved={true} signedIn={true} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<HeartIcon size={28} />}
            title="No saved homes yet"
            message="Tap the heart on any listing to save it here and compare later."
            action={{ href: "/properties", label: "Start browsing" }}
          />
        )}
      </main>
      <Footer />
    </>
  );
}
