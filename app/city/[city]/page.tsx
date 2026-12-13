import { getSavedIds } from "@/lib/services/userDataService";
import { getCurrentUser } from "@/lib/session";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyCard from "@/components/home/property-card";
import { PinIcon, SearchIcon } from "@/components/ui/icons";
import { categories } from "@/lib/constants";
import CustomButton from "@/components/ui/customButton";
import { countProperties, getLocalities, getProperties } from "@/lib/services/propertyService";

// "navi-mumbai" in the URL → "Navi Mumbai"
const toName = (slug: string) =>
  slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

export async function generateMetadata({ params }: PageProps<"/city/[city]">): Promise<Metadata> {
  const { city } = await params;
  return { title: `Homes in ${toName(city)} | Homigo` };
}

export default async function CityPage({ params }: PageProps<"/city/[city]">) {
  const { city } = await params;
  const cityName = toName(city);

  const total = await countProperties({ city: cityName });
  if (total === 0) notFound();

  const localities = await getLocalities(cityName, 8);
  const listings = await getProperties({ city: cityName, limit: 3 });
  const user = await getCurrentUser();
  const savedIds = await getSavedIds(user?.id);

  return (
    <>
      <Navbar />
      <section className="bg-forest text-white">
        <div className="mx-auto flex max-w-300 flex-col gap-5 px-6 pt-10 pb-14">
          <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-pale">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="font-semibold text-white">{cityName}</span>
          </nav>
          <h1 className="max-w-200 font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[56px]">
            Homes in <span className="text-amber">{cityName}</span>, direct from owners
          </h1>
          <p className="max-w-150 text-[17px] leading-relaxed text-pale">{total} {total === 1 ? "home" : "homes"} listed by owners right now.</p>

          <form action="/properties" className="flex max-w-170 flex-wrap gap-2 rounded-[20px] bg-white p-2">
            <input type="hidden" name="city" value={cityName} />
            <label className="flex min-w-0 flex-[1_1_240px] flex-col gap-0.5 rounded-field bg-sand px-3.5 py-2.5 text-xs font-bold text-muted">
              LOCALITY
              <input
                type="text"
                name="q"
                placeholder={`Search in ${cityName}`}
                className="bg-transparent pt-1 text-base font-medium text-ink outline-none placeholder:text-muted/70"
              />
            </label>
            <CustomButton
              type="submit"
              className="flex min-h-15 flex-none cursor-pointer items-center gap-2.5 rounded-field bg-brand px-7 font-bold text-white transition hover:bg-brand-dark"
            >
              <SearchIcon size={20} strokeWidth={2.4} />
              Search
            </CustomButton>
          </form>
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-12 px-6 pt-10 pb-18">
        <section className="flex flex-col gap-5">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Popular localities</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {localities.map((l) => (
              <Link
                key={l.locality}
                href={`/properties?city=${cityName}&q=${l.locality}`}
                className="flex flex-col gap-2 rounded-card bg-white p-4 transition hover:-translate-y-0.5 sm:p-5"
              >
                <span className="flex items-center gap-1.5 font-bold">
                  <PinIcon size={16} className="text-brand" />
                  {l.locality}
                </span>
                <span className="text-[13px] font-semibold text-brand">{l.total} {l.total === 1 ? "home" : "homes"} →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Browse by type</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/properties?city=${cityName}&category=${c.id}`}
                className="rounded-full border-[1.5px] border-line bg-white px-4 py-2.5 text-sm font-semibold hover:border-brand"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Latest in {cityName}</h2>
            <Link href={`/properties?city=${cityName}`} className="font-bold text-brand hover:text-brand-dark">
              View all →
            </Link>
          </div>
          {listings.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
              {listings.map((listing) => (
                <PropertyCard key={listing.id} listing={listing} isSaved={savedIds.includes(listing.id)} signedIn={!!user} />
              ))}
            </div>
          ) : (
            <p className="rounded-card bg-white p-8 text-center text-muted">
              No homes are listed in {cityName} yet.
            </p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
