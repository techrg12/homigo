import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyCard from "@/components/home/property-card";
import MobileCollapse from "@/components/ui/mobile-collapse";
import { SearchIcon } from "@/components/ui/icons";
import { categories } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import { getProperties } from "@/lib/services/propertyService";

export const metadata: Metadata = {
  title: "Search homes | Homigo",
};

const budgets = ["Any budget", "Under ₹50 L", "₹50 L – ₹1 Cr", "Above ₹1 Cr"];
const bedrooms = ["1", "2", "3", "4+"];

export default async function PropertiesPage({ searchParams }: PageProps<"/properties">) {

  const { type, q } = await searchParams;
  const listingType = type === "rent" || type === "sale" ? type : undefined
  const search = typeof q === "string" ? q.trim() : undefined;
  const results = await getProperties({type : listingType, limit: 6, q: search});

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">
            {listingType ? (listingType === "rent" ? "Homes for rent" : "Homes for sale") : "All homes"} in Pune
          </h1>
          <p className="text-muted">{results.length} verified listings, direct from owners</p>
        </div>

        <div className="flex flex-wrap items-start gap-6">
          <aside className="flex w-full flex-col gap-4 rounded-card bg-white p-4 lg:sticky lg:top-24 lg:w-75 lg:flex-none lg:p-5">
            <MobileCollapse label="Filters">
            <form className="flex flex-col gap-5">
              <div className="flex rounded-field bg-sand p-1" role="radiogroup" aria-label="Listing type">
                {[
                  { value: "sale", label: "Buy" },
                  { value: "rent", label: "Rent" },
                ].map((t) => (
                  <label
                    key={t.value}
                    className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl text-[15px] font-bold text-muted has-checked:bg-ink has-checked:text-white"
                  >
                    <input type="radio" name="type" value={t.value} defaultChecked={(type ?? "sale") === t.value} className="sr-only" />
                    {t.label}
                  </label>
                ))}
              </div>

              <label className="flex flex-col gap-2 text-sm font-semibold">
                Location
                <input type="text" name="q" defaultValue={search} placeholder="City or locality" className="field-input" />
              </label>

              <label className="flex flex-col gap-2 text-sm font-semibold">
                Budget
                <select name="budget" className="field-input">
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>

              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-semibold">Property type</legend>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <label
                      key={c.id}
                      className="cursor-pointer rounded-full border-[1.5px] border-line px-3 py-1.5 text-[13px] font-semibold has-checked:border-brand has-checked:bg-mint"
                    >
                      <input type="checkbox" name="category" value={c.id} className="sr-only" />
                      {c.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-semibold">Bedrooms</legend>
                <div className="flex gap-2">
                  {bedrooms.map((b) => (
                    <label
                      key={b}
                      className="flex size-11 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-line font-bold has-checked:border-brand has-checked:bg-mint"
                    >
                      <input type="radio" name="beds" value={b} className="sr-only" />
                      {b}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="flex min-h-8 items-center gap-2.5 text-sm">
                <input type="checkbox" name="verified" className="size-4.5 accent-brand" />
                Verified owners only
              </label>

              <CustomButton
                type="submit"
                className="flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-field bg-brand font-bold text-white transition hover:bg-brand-dark"
              >
                <SearchIcon size={18} strokeWidth={2.4} />
                Apply filters
              </CustomButton>
              <Link href="/properties" className="text-center text-sm font-semibold text-brand hover:text-brand-dark">
                Clear all
              </Link>
            </form>
            </MobileCollapse>
          </aside>

          <section className="flex min-w-0 flex-1 basis-full flex-col gap-5 lg:basis-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted">
                Showing <b className="text-ink">1–{results.length}</b> of {results.length}
              </span>
              <label className="flex items-center gap-2 text-sm font-semibold">
                Sort by
                <select name="sort" className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2 text-sm font-medium">
                  <option>Newest first</option>
                  <option>Price: low to high</option>
                  <option>Price: high to low</option>
                </select>
              </label>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
                {results.map((l) => (
                  <PropertyCard key={l.id} listing={l} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-card bg-white p-12 text-center">
                <h2 className="font-display text-2xl font-extrabold">No homes match these filters</h2>
                <p className="text-muted">Try a wider budget or a nearby locality.</p>
                <Link href="/properties" className="font-bold text-brand hover:text-brand-dark">
                  Clear filters
                </Link>
              </div>
            )}

            <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-4">
              <CustomButton type="button" disabled className="min-h-11 rounded-full border-[1.5px] border-line px-4 font-semibold text-muted">
                Previous
              </CustomButton>
              <span className="flex size-11 items-center justify-center rounded-full bg-ink font-bold text-white">1</span>
              <CustomButton type="button" className="flex size-11 cursor-pointer items-center justify-center rounded-full font-bold hover:bg-white">2</CustomButton>
              <CustomButton type="button" className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-ink px-4 font-semibold">
                Next
              </CustomButton>
            </nav>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
