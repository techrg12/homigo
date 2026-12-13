import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyActions from "@/components/property/property-actions";
import EnquiryCard from "@/components/property/enquiry-card";
import { PathIcon, PinIcon } from "@/components/ui/icons";
import { getPropertiesById } from "@/lib/services/propertyService";
import PropertyCover from "@/components/property/propertyImage";
import { getPropertyDisplay } from "@/lib/helper/getPropertyDisplay";
import { formatPrice } from "@/lib/helper/formatPrice";
import { getCurrentUser } from "@/lib/session";
import { getSavedIds } from "@/lib/services/userDataService";
import { amenityIcons, EMI_DEFAULTS } from "@/lib/constants";

export async function generateMetadata({
  params,
}: PageProps<"/properties/[id]">): Promise<Metadata> {
  const { id } = await params;
  const listing = await getPropertiesById(id);
  return {
    title: listing
      ? `${listing.title} | Homigo`
      : "Property not found | Homigo",
  };
}

export default async function PropertyDetailPage({
  params,
}: PageProps<"/properties/[id]">) {
  const { id } = await params;
  const listing = await getPropertiesById(id);
  if (!listing) notFound();
  const { tag, price, per, verified, art, bg, ink } =
    getPropertyDisplay(listing);

  const {loanPercent, years,interestRate } = EMI_DEFAULTS  

  const city = listing.city.split(", ").at(-1);
  const user = await getCurrentUser();
  const savedIds = await getSavedIds(user?.id);
  const signedIn = !!user;

  const facts = [
    { label: "Bedrooms", value: listing.bedrooms },
    { label: "Bathrooms", value: listing.bathrooms },
    { label: "Area", value: `${listing.area} sqft` },
    { label: "Floor", value: listing.floor },
    { label: "Furnishing", value: listing.furnishing },
  ].filter((items) => items.value !== null);

  const badge =
    listing.available_from && new Date(listing.available_from) > new Date()
      ? `Available from ${listing.available_from}`
      : "Ready to move";

  const loan = listing.price * (loanPercent / 100);
  const monthlyRate = interestRate / 12 / 100;
  const months = years * 12;
  const emi =
    (loan * monthlyRate * (1 + monthlyRate) ** months) /
    ((1 + monthlyRate) ** months - 1);

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-7 px-6 pt-6 pb-18">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap gap-2 text-sm text-muted"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/city/${city?.toLowerCase()}`}
            className="hover:text-ink"
          >
            {city}
          </Link>
          <span>/</span>
          <Link
            href={`/properties?city=${city}&q=${listing.locality}`}
            className="hover:text-ink"
          >
            {listing.locality}
          </Link>
          <span>/</span>
          <span className="font-semibold text-ink">{listing.title}</span>
        </nav>

        <section className="flex flex-col gap-3">
          <div className={`relative flex h-80 items-end justify-center overflow-hidden rounded-3xl md:h-105 ${bg} ${ink}`}>
            <PropertyCover art={art} title={listing.title} src={listing.images[0]?.image_url ?? null} />
          </div>
          {listing.images.length > 1 && (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {listing.images.slice(1, 5).map((image) => (
                <div key={image.id} className={`relative flex h-40 items-end justify-center overflow-hidden rounded-3xl ${bg} ${ink}`}>
                  <PropertyCover art={art} title={listing.title} src={image.image_url} />
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex flex-[1_1_520px] flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-bold">
                {tag}
              </span>
              {verified && (
                <span className="rounded-full bg-forest px-3 py-1.5 text-[13px] font-bold text-white">
                  ✓ Owner verified
                </span>
              )}
              <span className="rounded-full bg-amber px-3 py-1.5 text-[13px] font-bold">
                {badge}
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[44px]">
              {listing.title}
            </h1>
            <div className="flex items-center gap-1.5 text-muted">
              <PinIcon size={18} />
              {listing.address}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <div className="font-display text-4xl leading-none font-extrabold md:text-[44px]">
              {price}
            </div>
            <div className="text-sm text-muted">{per}</div>
            <PropertyActions title={listing.title} propertyId={listing.id} initialSaved={savedIds.includes(listing.id)} signedIn={signedIn} />
          </div>
        </section>

        <section className="flex flex-wrap items-start gap-7">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <div className="grid grid-cols-2 gap-5 rounded-card bg-white p-5 sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] sm:p-6">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold text-muted">
                    {f.label}
                  </span>
                  <span className="text-lg font-bold">{f.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-card bg-white p-6">
              <h2 className="font-display text-[26px] font-extrabold">
                About this home
              </h2>
              <p className="leading-[1.7] text-[#33403a]">
                {listing.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-card bg-white p-6">
              <h2 className="font-display text-[26px] font-extrabold">
                Amenities
              </h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] sm:gap-3">
                {listing.amenities.map((name) => (
                  <div
                    key={name}
                    className="flex items-center gap-2.5 rounded-field bg-sand p-2.5 text-sm font-semibold sm:gap-3 sm:p-3 sm:text-[15px]"
                  >
                    <span className="flex size-9 items-center justify-center rounded-[10px] bg-mint text-brand">
                      <PathIcon d={amenityIcons[name]} size={18} />
                    </span>
                    {name}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-card bg-white p-6">
              <h2 className="font-display text-[26px] font-extrabold">
                Location
              </h2>
              <iframe
                title={`Map of ${listing.locality}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${listing.locality}, ${listing.city}`)}&output=embed`}
                loading="lazy"
                className="h-65 w-full rounded-2xl border-0"
              />
            </div>
          </div>

          <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
            <EnquiryCard
              propertyId={listing.id}
              signedIn={signedIn}
              isOwn={user?.id === listing.owner_id}
              owner={{
                initials: (listing.ownerFirstName[0] + listing.ownerLastName[0]).toUpperCase(),
                name: `${listing.ownerFirstName} ${listing.ownerLastName}`,
                note: "owner",
              }}
            />

            {listing.listing_type === "sale" && (
              <div className="flex flex-col gap-3 rounded-card bg-white p-5">
                <span className="font-bold">Estimated EMI</span>
                <span className="font-display text-3xl font-extrabold text-brand">
                  {formatPrice(emi)}
                  <span className="font-sans text-[15px] font-medium text-muted">
                    {" "}
                    / month
                  </span>
                </span>
                <span className="text-[13px] text-muted">
                  {`${loanPercent}% loan · ${interestRate}% interest · ${years} years
`}
                </span>
              </div>
            )}
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
