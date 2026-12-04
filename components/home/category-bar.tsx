import Link from "next/link";
import { PathIcon } from "@/components/ui/icons";
import { categories } from "@/lib/dummy-data";

export default function CategoryBar() {
  return (
    <section className="relative mx-auto -mt-10 w-full max-w-[1200px] px-6">
      <div className="grid grid-cols-2 gap-2.5 rounded-3xl bg-white p-3 sm:grid-cols-3 sm:p-5 lg:grid-cols-6 shadow-[0_20px_50px_-30px_rgba(14,59,51,0.5)]">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/properties?category=${c.id}`}
            className="flex min-h-13 items-center justify-center gap-2 rounded-field border-[1.5px] border-[#e7e3d8] bg-white px-2 text-sm font-bold text-ink transition hover:border-brand/50 hover:bg-mint hover:text-brand-dark sm:gap-2.5 sm:px-4 sm:text-[15px]"
          >
            <PathIcon d={c.icon} />
            {c.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
