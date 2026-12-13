import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
};

// Brand mark: a house whose tall chimney and arched door form the letter "h".
export function LogoMark({ size = 36, tone = "amber" }: { size?: number; tone?: "amber" | "forest" }) {
  const bg = tone === "amber" ? "#F2B544" : "#0E3B33";
  const ink = tone === "amber" ? "#0E3B33" : "#F2B544";

  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill={bg} />
      <path
        d="M7.5 28V8h5v5L18 9l10.5 8v11h-6v-6a4.5 4.5 0 0 0-9 0v6Z"
        fill={ink}
        stroke={ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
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
