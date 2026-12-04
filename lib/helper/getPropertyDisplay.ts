import { formatPrice } from "./formatPrice";

type PropertyDisplayProps = {
  listing_type: "rent" | "sale";
  price: number;
  area: number;
  category: string;
};

export const getPropertyDisplay = (listing: PropertyDisplayProps) => {
  const isRent = listing.listing_type === "rent";
  const tag = isRent ? "For Rent" : "For Sale";
  const price = formatPrice(listing.price);
  const per = isRent
    ? "per month"
    : `${formatPrice(listing.price / listing.area)} / sqft`;
  let art: "flat" | "house" | "plot" = "flat";
  if (listing.category === "plot") art = "plot";
  if (listing.category === "house") art = "house";

  return {
    tag,
    price,
    per,
    art,
    verified: false,
    bg: "bg-amber",
    ink: "text-forest",
  };
};
