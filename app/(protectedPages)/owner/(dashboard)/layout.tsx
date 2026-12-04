import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import SectionTabs from "@/components/ui/section-tabs";

const tabs = [
  { href: "/owner", label: "My listings" },
  { href: "/owner/enquiries", label: "Enquiries" },
];

// Header + tabs for the dashboard pages (not the edit page).
export default function OwnerDashboardLayout({ children }: LayoutProps<"/owner">) {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Owner dashboard</h1>
            <p className="text-muted">Manage your listings and reply to people who want to see them.</p>
          </div>
          <Link
            href="/post-properties"
            className="rounded-full bg-amber px-5 py-3 font-bold text-ink transition hover:brightness-95"
          >
            + Post a property
          </Link>
        </div>
        <SectionTabs label="Owner sections" tabs={tabs} />
        {children}
      </main>
      <Footer />
    </>
  );
}
