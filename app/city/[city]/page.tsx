import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyCard from "@/components/home/property-card";
import { PinIcon, SearchIcon } from "@/components/ui/icons";
import { cityDetails } from "@/lib/dummy-data";
import { categories } from "@/lib/constants";
import CustomButton from "@/components/ui/customButton";
import { getProperties } from "@/lib/services/propertyService";

export async function generateMetadata({ params }: PageProps<"/city/[city]">): Promise<Metadata> {
  const { city } = await params;
  const detail = cityDetails[city.toLowerCase()];
  return { title: detail ? `Homes in ${detail.name} | Homigo` : "City not found | Homigo" };
}

export default async function CityPage({ params }: PageProps<"/city/[city]">) {
  const { city } = await params;
  const detail = cityDetails[city.toLowerCase()];
  if (!detail) notFound();

  const listings = await getProperties({ city: detail.name, limit: 3 });

  return (
    <>
      <Navbar />
      <section className="bg-forest text-white">
        <div className="mx-auto flex max-w-300 flex-col gap-5 px-6 pt-10 pb-14">
          <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-pale">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="font-semibold text-white">{detail.name}</span>
          </nav>
          <h1 className="max-w-200 font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[56px]">
            Homes in <span className="text-amber">{detail.name}</span>, direct from owners
          </h1>
          <p className="max-w-150 text-[17px] leading-relaxed text-pale">{detail.blurb}</p>

          <form action="/properties" className="flex max-w-170 flex-wrap gap-2 rounded-[20px] bg-white p-2">
            <input type="hidden" name="city" value={detail.name} />
            <label className="flex min-w-0 flex-[1_1_240px] flex-col gap-0.5 rounded-field bg-sand px-3.5 py-2.5 text-xs font-bold text-muted">
              LOCALITY
              <input
                type="text"
                name="q"
                placeholder={`Search in ${detail.name}`}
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
            {detail.localities.map((l) => (
              <Link
                key={l.name}
                href={`/properties?city=${detail.name}&q=${l.name}`}
                className="flex flex-col gap-2 rounded-card bg-white p-4 transition hover:-translate-y-0.5 sm:p-5"
              >
                <span className="flex items-center gap-1.5 font-bold">
                  <PinIcon size={16} className="text-brand" />
                  {l.name}
                </span>
                <span className="text-sm text-muted">{l.avgPrice}</span>
                <span className="text-[13px] font-semibold text-brand">{l.listings} homes →</span>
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
                href={`/properties?city=${detail.name}&category=${c.id}`}
                className="rounded-full border-[1.5px] border-line bg-white px-4 py-2.5 text-sm font-semibold hover:border-brand"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Latest in {detail.name}</h2>
            <Link href={`/properties?city=${detail.name}`} className="font-bold text-brand hover:text-brand-dark">
              View all →
            </Link>
          </div>
          {listings.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
              {listings.map((listing) => (
                <PropertyCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="rounded-card bg-white p-8 text-center text-muted">
              No homes are listed in {detail.name} yet.
            </p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
