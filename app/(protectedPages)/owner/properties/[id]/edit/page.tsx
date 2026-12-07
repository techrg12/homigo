import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyForm from "@/components/owner/property-form";
import { listings, propertyDetail } from "@/lib/dummy-data";

export const metadata: Metadata = {
  title: "Edit listing | Homigo",
};

// UI only. Load the property from the DB (and check it belongs to the logged-in owner).
export default async function EditPropertyPage({ params }: PageProps<"/owner/properties/[id]/edit">) {
  const { id } = await params;
  const listing = listings.find((l) => l.id === Number(id));
  if (!listing) notFound();

  const [locality, city] = listing.location.split(", ");

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-4 px-6 pt-6 pb-18">
        <Link href="/owner" className="text-sm font-semibold text-brand hover:text-brand-dark">
          ← Back to my listings
        </Link>
        <div className="flex flex-wrap items-start gap-7">
          <PropertyForm
            mode="edit"
            initial={{
              listingType: listing.tag === "For rent" ? "rent" : "sale",
              category: listing.art === "plot" ? "plot" : listing.art === "house" ? "house" : "flat",
              title: listing.title,
              city,
              locality,
              address: propertyDetail.address,
              bedrooms: "2",
              bathrooms: "2",
              area: "1050",
              floor: "7 of 14",
              facing: "East",
              furnishing: "Semi-furnished",
              amenities: ["Covered parking", "Lift", "Gym"],
              description: propertyDetail.description,
              price: "8500000",
            }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
