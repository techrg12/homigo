import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyForm from "@/components/owner/property-form";
import { PropertyFormInput } from "@/components/type/propertyTypes";
import { db } from "@/db";
import { properties } from "@/db/schemas";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Edit listing | Homigo",
};

export default async function EditPropertyPage({ params }: PageProps<"/owner/properties/[id]/edit">) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!z.uuid().safeParse(id).success) notFound();

  // owner_id check: nobody can open another owner's listing
  const [listing] = await db
    .select()
    .from(properties)
    .where(and(eq(properties.id, id), eq(properties.owner_id, user.id)));
  if (!listing) notFound();

  const initial = {
    listingType: listing.listing_type,
    category: listing.category as PropertyFormInput["category"],
    title: listing.title,
    city: listing.city,
    locality: listing.locality,
    address: listing.address,
    pincode: listing.pincode,
    bedrooms: listing.bedrooms ?? "",
    bathrooms: listing.bathrooms ?? "",
    area: listing.area,
    floor: listing.floor ?? "",
    facing: listing.facing as PropertyFormInput["facing"],
    furnishing: listing.furnishing ?? "",
    amenities: listing.amenities,
    description: listing.description,
    price: listing.price,
    negotiable: listing.negotiable,
    availableFrom: listing.available_from ?? "",
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-4 px-6 pt-6 pb-18">
        <Link href="/owner" className="text-sm font-semibold text-brand hover:text-brand-dark">
          ← Back to my listings
        </Link>
        <div className="flex flex-wrap items-start gap-7">
          <PropertyForm mode="edit" propertyId={listing.id} initial={initial} />
        </div>
      </main>
      <Footer />
    </>
  );
}
