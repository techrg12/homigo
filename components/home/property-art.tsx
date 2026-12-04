import type { PropertyArt as Art } from "@/lib/dummy-data";

// Line illustrations used as photo placeholders until real images are uploaded.
const paths: Record<Art, string> = {
  flat: "M30 140V40h70v100M100 140V70h70v70M45 60h15M70 60h15M45 85h15M70 85h15M45 110h15M70 110h15M120 90h12M145 90h12M120 112h12M145 112h12",
  house: "M20 140V75l80-55 80 55v65M75 140v-40h50v40M40 90h25v22H40zM135 90h25v22h-25z",
  plot: "M10 140h180M30 140l20-60h100l20 60M70 80v60M130 80v60M95 50v30M85 50h20",
};

export default function PropertyArt({ art, className = "" }: { art: Art; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={paths[art]} />
    </svg>
  );
}
