export const formatPrice = (price: number) => {
  if (price >= 1e7) {
    return `₹ ${Number((price / 1e7).toFixed(2))} Cr`;
  }
  if (price >= 1e5) {
    return `₹ ${Number((price / 1e5).toFixed(2))} L`;
  }
  return `₹ ${Math.round(price).toLocaleString("en-IN")}`;
};