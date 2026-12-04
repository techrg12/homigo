import Link from "next/link";

export default function ListCta() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 pt-2 pb-18">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-amber p-8 md:p-12">
        <div className="flex flex-[1_1_420px] flex-col gap-2.5">
          <h2 className="font-display text-4xl leading-[1.05] font-extrabold text-ink md:text-[40px]">
            Own a property? List it free.
          </h2>
          <p className="text-[17px] text-[#3a2a05]">
            Add photos, set your price and start getting enquiries from genuine buyers and tenants.
          </p>
        </div>
        <Link
          href="/post-properties"
          className="rounded-full bg-ink px-7 py-[18px] text-base font-bold text-white transition hover:bg-forest"
        >
          Post your property →
        </Link>
      </div>
    </section>
  );
}
