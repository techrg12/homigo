import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
};

// Brand mark: a home with a smile, the "amigo" in Homigo.
export function LogoMark({ size = 36, tone = "amber" }: { size?: number; tone?: "amber" | "forest" }) {
  const bg = tone === "amber" ? "#F2B544" : "#0E3B33";
  const ink = tone === "amber" ? "#0E3B33" : "#F2B544";

  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill={bg} />
      <path
        d="M7 17 18 8l11 9M10 15v13h16V15"
        fill="none"
        stroke={ink}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 21.5a4 4 0 0 0 8 0"
        fill="none"
        stroke={ink}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </svg>
  );
}

// "light" = white text for dark backgrounds, "dark" = ink text for light backgrounds.
export default function Logo({ variant = "light" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label="Homigo home"
      className={`flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight ${
        isLight ? "text-white" : "text-ink"
      }`}
    >
      <LogoMark tone={isLight ? "amber" : "forest"} />
      homigo
    </Link>
  );
}
