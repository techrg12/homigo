import Link from "next/link";
import Logo from "./logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-pale">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
        <div className="flex flex-col gap-1">
          <Logo />
          <span className="text-[13px]">Homes, direct from owners.</span>
        </div>
        <nav className="flex flex-wrap gap-5">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-white/10 px-6 py-4 text-center text-[13px]">
        © {new Date().getFullYear()} Homigo. Designed and built by Rohit Gautam.
      </p>
    </footer>
  );
}
