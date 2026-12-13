import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { markAllReadAction } from "@/actions/notificationActions";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import CustomButton from "@/components/ui/customButton";
import { getCurrentUser } from "@/lib/session";
import { getNotifications } from "@/lib/services/notificationService";

export const metadata: Metadata = {
  title: "Notifications | Homigo",
};

export default async function NotificationsPage({ searchParams }: PageProps<"/notifications">) {
  const { tab } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const rows = await getNotifications(user.id, tab === "unread");

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-200 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Notifications</h1>
          <form action={markAllReadAction}>
            <CustomButton type="submit" className="cursor-pointer text-sm font-bold text-brand hover:text-brand-dark">
              Mark all as read
            </CustomButton>
          </form>
        </div>

        <div className="flex gap-4 text-sm font-bold">
          <Link href="/notifications" className={tab === "unread" ? "text-muted" : "text-ink underline"}>All</Link>
          <Link href="/notifications?tab=unread" className={tab === "unread" ? "text-ink underline" : "text-muted"}>Unread</Link>
        </div>

        {rows.length === 0 && <p className="rounded-card bg-white p-8 text-center text-muted">You’re all caught up.</p>}

        <ul className="flex flex-col gap-2">
          {rows.map((n) => (
            <li key={n.id}>
              <Link href={n.href} className={`flex flex-col gap-1 rounded-card p-5 ${n.is_read ? "bg-white/60" : "bg-white"}`}>
                <span className={n.is_read ? "font-semibold" : "font-bold"}>{n.title}</span>
                <span className="text-[13px] text-muted">
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(n.created_at)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
