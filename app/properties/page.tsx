import { getSavedIds } from "@/lib/services/userDataService";
import { getCurrentUser } from "@/lib/session";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyCard from "@/components/home/property-card";
import MobileCollapse from "@/components/ui/mobile-collapse";
import { SearchIcon } from "@/components/ui/icons";
import { budgetOptions, categories } from "@/lib/constants";
import CustomButton from "@/components/ui/customButton";
import { countProperties, getProperties } from "@/lib/services/propertyService";

export const metadata: Metadata = {
  title: "Search homes | Homigo",
};

const bedrooms = ["1", "2", "3", "4+"];
const PAGE_SIZE = 12;

export default async function PropertiesPage({ searchParams }: PageProps<"/properties">) {
  const params = await searchParams;
  const { type, q, city, category, beds, budget, sort, page } = params;

  const selectedBudget = budgetOptions.find((b) => b.value === budget);
  let listingType: "sale" | "rent" | undefined;
  if (type === "rent" || type === "sale") listingType = type;
  // A budget belongs to sale or rent, so it also decides the listing type.
  if (selectedBudget) listingType = selectedBudget.type;

  const search = typeof q === "string" ? q.trim() : "";
  const cityName = typeof city === "string" ? city.replaceAll("-", " ") : "";

  // One checkbox ticked gives a string, more than one gives an array.
  let selected: string[] = [];
  if (Array.isArray(category)) selected = category;
  else if (category) selected = [category];

  const bedCount = Number(beds) || undefined;
  let sortBy: "newest" | "price_asc" | "price_desc" = "newest";
  if (sort === "price_asc" || sort === "price_desc") sortBy = sort;

  const filters = {
    type: listingType,
    q: search,
    city: cityName,
    categories: selected,
    beds: bedCount,
    minPrice: selectedBudget?.min,
    maxPrice: selectedBudget?.max,
    sort: sortBy,
  };

  const total = await countProperties(filters);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(pages, Math.max(1, Number(page) || 1));
  const results = await getProperties({ ...filters, limit: PAGE_SIZE, offset: (currentPage - 1) * PAGE_SIZE });

  const user = await getCurrentUser();
  const savedIds = await getSavedIds(user?.id);

  // Same filters in the URL, only the page number changes.
  const pageHref = (pageNumber: number) => {
    const query = new URLSearchParams();
    if (listingType) query.set("type", listingType);
    if (search) query.set("q", search);
    if (cityName) query.set("city", cityName);
    selected.forEach((item) => query.append("category", item));
    if (bedCount) query.set("beds", String(bedCount));
    if (selectedBudget) query.set("budget", selectedBudget.value);
    query.set("sort", sortBy);
    query.set("page", String(pageNumber));
    return `/properties?${query}`;
  };

  const place = cityName || search;

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">
            {listingType ? (listingType === "rent" ? "Homes for rent" : "Homes for sale") : "All homes"}{place ? ` in ${place}` : ""}
          </h1>
          <p className="text-muted">{total} listings, direct from owners</p>
        </div>

        <div className="flex flex-wrap items-start gap-6">
          <aside className="flex w-full flex-col gap-4 rounded-card bg-white p-4 lg:sticky lg:top-24 lg:w-75 lg:flex-none lg:p-5">
            <MobileCollapse label="Filters">
            <form key={JSON.stringify(params)} action="/properties" className="flex flex-col gap-5">
              {cityName && <input type="hidden" name="city" value={cityName} />}
              <div className="flex rounded-field bg-sand p-1" role="radiogroup" aria-label="Listing type">
                {[
                  { value: "", label: "All" },
                  { value: "sale", label: "Buy" },
                  { value: "rent", label: "Rent" },
                ].map((t) => (
                  <label
                    key={t.value}
                    className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl text-[15px] font-bold text-muted has-checked:bg-ink has-checked:text-white"
                  >
                    <input type="radio" name="type" value={t.value} defaultChecked={(listingType ?? "") === t.value} className="sr-only" />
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
                <select name="budget" defaultValue={selectedBudget?.value ?? ""} className="field-input">
                  <option value="">Any budget</option>
                  {budgetOptions.map((b) => (
                    <option key={b.value} value={b.value}>{b.label}</option>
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
                      <input type="checkbox" name="category" value={c.id} defaultChecked={selected.includes(c.id)} className="sr-only" />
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
                      <input type="radio" name="beds" value={parseInt(b, 10)} defaultChecked={bedCount === parseInt(b, 10)} className="sr-only" />
                      {b}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="flex flex-col gap-2 text-sm font-semibold">
                Sort by
                <select name="sort" defaultValue={sortBy} className="field-input">
                  <option value="newest">Newest first</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                </select>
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
            <span className="text-sm text-muted">
              Showing <b className="text-ink">{total ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–{(currentPage - 1) * PAGE_SIZE + results.length}</b> of {total}
            </span>

            {results.length > 0 ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
                {results.map((l) => (
                  <PropertyCard key={l.id} listing={l} isSaved={savedIds.includes(l.id)} signedIn={!!user} />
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

            {pages > 1 && (
              <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-4">
                {currentPage > 1 && (
                  <Link href={pageHref(currentPage - 1)} className="rounded-full border-[1.5px] border-ink px-4 py-2.5 font-semibold">Previous</Link>
                )}
                <span className="text-sm font-semibold">Page {currentPage} of {pages}</span>
                {currentPage < pages && (
                  <Link href={pageHref(currentPage + 1)} className="rounded-full border-[1.5px] border-ink px-4 py-2.5 font-semibold">Next</Link>
                )}
              </nav>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
