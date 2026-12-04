import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import SectionTabs from "@/components/ui/section-tabs";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

const tabs = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/listings", label: "Listings" },
  { href: "/admin/users", label: "Users" },
];

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    redirect("/");
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-col gap-2">
          <span className="w-fit rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">Admin</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Admin panel</h1>
        </div>
        <SectionTabs label="Admin sections" tabs={tabs} />
        {children}
      </main>
      <Footer />
    </>
  );
}
