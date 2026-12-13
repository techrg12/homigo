import Link from "next/link";
import { ShieldCheckIcon } from "@/components/ui/icons";
import { formatPrice } from "@/lib/helper/formatPrice";
import { getLocalities, getProperties, PropertyListItem } from "@/lib/services/propertyService";
import SearchCard from "./search-card";

export default async function Hero() {
  const localities = await getLocalities();
  const [latest] = await getProperties({ type: "sale", limit: 1 });

  return (
    <section className="overflow-hidden bg-forest text-white">
      <div className="mx-auto flex max-w-300 flex-wrap items-center gap-12 px-6 pt-12 pb-22">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <span className="flex items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[13px] font-semibold text-[#e7efec]">
            <span className="size-2 rounded-full bg-amber" />
            No brokerage. Talk directly to owners.
          </span>

          <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight md:text-[64px]">
            Find the home you’ll <span className="text-amber">love coming back to.</span>
          </h1>

          <p className="max-w-130 text-lg leading-relaxed text-pale">
            Flats, houses and plots for sale or rent. Filter by what matters and
            shortlist in one tap.
          </p>

          <SearchCard />

          {localities.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-pale">
              Popular:
              {localities.map(({ locality: place }) => (
                <Link
                  key={place}
                  href={`/properties?q=${place}`}
                  className="rounded-full border border-white/20 px-3 py-1.5 text-white transition hover:bg-white/10"
                >
                  {place}
                </Link>
              ))}
            </div>
          )}
        </div>

        <HeroCollage latest={latest} />
      </div>
    </section>
  );
}

function HeroCollage({ latest }: { latest?: PropertyListItem }) {
  return (
    <div className="relative h-105 min-w-0 flex-[1_1_420px] md:h-130">
      <div className="absolute top-0 left-0 flex h-[64%] w-[62%] items-end justify-center overflow-hidden rounded-[28px] bg-amber text-forest transition duration-300 hover:scale-[1.02]">
        <svg width="88%" height="80%" viewBox="0 0 200 160" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" aria-hidden="true">
          <path d="M20 160V70l60-45 60 45v90M140 160V95h40v65M68 160v-30h24v30M150 110h20M150 125h20" />
          <rect x="45" y="85" width="25" height="25" />
          <rect x="90" y="85" width="25" height="25" />
        </svg>
      </div>

      <div className="absolute top-9 right-0 flex h-[46%] w-[34%] items-end justify-center overflow-hidden rounded-[28px] bg-clay text-[#3a1a0e] transition duration-300 hover:scale-[1.02]">
        <svg width="80%" height="84%" viewBox="0 0 100 160" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" aria-hidden="true">
          <rect x="15" y="20" width="70" height="140" />
          <path d="M30 40h12M58 40h12M30 62h12M58 62h12M30 84h12M58 84h12M30 106h12M58 106h12M42 160v-28h16v28" />
        </svg>
      </div>

      <div className="absolute right-[6%] bottom-0 flex h-[40%] w-[58%] items-end justify-center overflow-hidden rounded-[28px] bg-sage text-forest transition duration-300 hover:scale-[1.02]">
        <svg width="90%" height="76%" viewBox="0 0 240 110" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" aria-hidden="true">
          <path d="M10 110V55h90V30h70l60 30v50M185 110V80h26v30" />
          <rect x="30" y="70" width="30" height="20" />
          <rect x="120" y="50" width="34" height="22" />
        </svg>
      </div>

      {latest && (
      <Link href={`/properties/${latest.id}`} className="absolute bottom-11 left-[4%] flex items-center gap-3 rounded-[18px] bg-white px-4 py-3.5 text-ink shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)]">
        <span className="flex size-11 items-center justify-center rounded-xl bg-mint text-brand">
          <ShieldCheckIcon size={22} strokeWidth={2.2} />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-bold">{latest.bedrooms ? `${latest.bedrooms} BHK · ` : ""}{latest.locality}</span>
          <span className="text-[13px] text-muted">Direct from owner · {formatPrice(latest.price)}</span>
        </span>
      </Link>
      )}
    </div>
  );
}
