import Link from "next/link";
import { PinIcon } from "@/components/ui/icons";
import WishlistButton from "./wishlist-button";
import { formatPrice } from "@/lib/helper/formatPrice";
import PropertyCover from "../property/propertyImage";
import { PropertyListItem } from "@/lib/services/propertyService";
import { getPropertyDisplay } from "@/lib/helper/getPropertyDisplay";

// type Listing = typeof properties.$inferSelect & {cover: string | null};

export default function PropertyCard({ listing }: { listing: PropertyListItem }) {
  const tag = listing.listing_type === "sale" ? "For Sale" : "For Rent";
  const price = formatPrice(listing.price);
  const per =
    listing.listing_type === "rent"
      ? "per month"
      : `${formatPrice(listing.price / listing.area)} / sqft`;
  const title = listing.title;
  const location = `${listing.locality}, ${listing.city}`;
  const specs = [
    listing.bedrooms ? `${listing.bedrooms} Beds` : null,
    listing.bathrooms ? `${listing.bathrooms} Baths` : null,
    `${listing.area} sqft`,
  ].filter((spec) => spec !== null);
 
  const {art, verified, bg, ink} = getPropertyDisplay(listing)

  return (
    <article className="flex flex-col overflow-hidden rounded-card bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(14,59,51,0.45)]">
      <div
        className={`relative flex h-52.5 items-end justify-center overflow-hidden ${bg} ${ink}`}
      >
        <PropertyCover art={art} title={title} src={listing.cover}/>

        <span className="absolute top-3.5 left-3.5 flex gap-1.5">
          <span className="rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-ink">
            {tag}
          </span>
          {verified && (
            <span className="rounded-full bg-forest px-2.5 py-1.5 text-xs font-bold text-white">
              ✓ Verified
            </span>
          )}
        </span>

        <WishlistButton initial={false} />
      </div>

      <div className="flex flex-col gap-2.5 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-[26px] font-extrabold">
            {price}
          </span>
          <span className="text-[13px] text-muted">{per}</span>
        </div>

        <Link
          href={`/properties/${listing.id}`}
          className="text-base font-bold hover:text-brand"
        >
          {title}
        </Link>

        <div className="flex items-center gap-1.5 text-sm text-muted">
          <PinIcon size={16} />
          {location}
        </div>

        <div className="flex flex-wrap gap-2 pt-1.5">
          {specs.map((s) => (
            <span
              key={s}
              className="rounded-full bg-sand px-3 py-1.5 text-[13px] font-semibold"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
