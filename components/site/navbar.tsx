import Link from "next/link";
import Logo from "./logo";
import MobileMenu from "./mobile-menu";
import UserMenu from "./user-menu";
import { countUnread } from "@/lib/services/notificationService";
import { getCurrentUser } from "@/lib/session";

const mainLinks = [
  { href: "/properties?type=sale", label: "Buy" },
  { href: "/properties?type=rent", label: "Rent" },
  { href: "/saved", label: "Wishlist" },
];

export default async function Navbar() {
  const user = await getCurrentUser();
  const unread = user ? await countUnread(user.id) : 0;

  // Account links live in the dropdown on desktop and in the hamburger menu on mobile.
  const accountLinks = user
    ? [
        { href: "/profile", label: "Profile" },
        { href: "/enquiries", label: "My enquiries" },
        { href: "/notifications", label: "Notifications" },
        ...(user.role === "user" ? [{href: "/profile#become-owner", label: "Become an owner"}] : []),
        ...(user.role === "owner" ? [{ href: "/owner", label: "Owner dashboard" }] : []),
        ...(user.role === "admin" ? [{ href: "/admin", label: "Admin panel" }] : []),
      ]
    : [{ href: "/login", label: "Login" }];
  const ctaHref = !user ? "/signup" : user?.role === "owner" ? "/post-properties" : "/profile#become-owner";
  const initials = user ? `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}`.toUpperCase() : "";

  return (
    <header className="sticky top-0 z-50 bg-forest">
      <div className="relative mx-auto flex max-w-300 items-center justify-between gap-4 px-6 py-3.5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainLinks.map((l) => (
            <Link key={l.href} href={l.href} className="px-3 py-2.5 font-medium text-pale hover:text-white">
              {l.label}
            </Link>
          ))}

          {user ? (
            <>
              <Link
                href="/notifications"
                aria-label="Notifications"
                className="relative ml-1 flex size-11 items-center justify-center rounded-full text-pale hover:bg-white/10 hover:text-white"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" />
                </svg>
                {unread > 0 && <span className="absolute top-2.5 right-2.5 size-2.5 rounded-full border-2 border-forest bg-amber" />}
              </Link>
              <UserMenu
                name={user.first_name}
                initials={initials || "?"}
                links={accountLinks}
              />
            </>
          ) : (
            <Link href="/login" className="px-3 py-2.5 font-semibold text-white">
              Login
            </Link>
          )}

          <Link
            href={ctaHref}
            className="ml-2 rounded-full bg-amber px-4.5 py-2.75 font-bold whitespace-nowrap text-ink transition hover:brightness-95"
          >
            Post property · Free
          </Link>
        </nav>

        <MobileMenu
          links={[...mainLinks, ...accountLinks]}
          greeting={user ? `Hi, ${user.first_name}` : undefined}
          ctaHref={ctaHref}
        />
      </div>
    </header>
  );
}
