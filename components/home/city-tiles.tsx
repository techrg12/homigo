import { getCities } from "@/lib/services/propertyService";
import Link from "next/link";

const tileColors = [
  { tile: "bg-forest text-white", label: "text-amber" },
  { tile: "bg-amber text-ink", label: "text-[#5a3e05]" },
  { tile: "bg-clay text-ink", label: "text-[#4a1f0d]" },
  { tile: "bg-sage text-ink", label: "text-forest" },
];

export default async function CityTiles() {
  const cities = await getCities();

  return (
    <section className="mx-auto flex w-full max-w-300 flex-col gap-7 px-6 py-14">
      <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-[40px]">
        Explore by city
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
        {cities.map((c, index) => {
          const colors = tileColors[index % tileColors.length]
          return (
            <Link
              key={index}
              href={`/city/${c.city.replaceAll(" ", "-").toLowerCase()}`}
              className={`flex h-45 flex-col justify-between rounded-card p-6 transition duration-300 hover:scale-[1.02] ${colors.tile}`}
            >
              <span className={`text-[13px] font-bold ${colors.label}`}>{c.total} {c.total === 1 ? "Home" : "Homes"}</span>
              <span className="flex items-center justify-between font-display text-3xl font-extrabold">
                {c.city} <span className="text-2xl">→</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
