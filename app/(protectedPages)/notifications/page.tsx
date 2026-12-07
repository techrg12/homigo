import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import { PathIcon } from "@/components/ui/icons";
import { notifications, type NotificationKind } from "@/lib/dummy-data";
import CustomButton from "@/components/ui/customButton";
import EmptyState from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Notifications | Homigo",
};

const kindStyle: Record<NotificationKind, { icon: string; tile: string }> = {
  enquiry: { icon: "M4 5h16v11H8l-4 4z", tile: "bg-amber text-forest" },
  price: { icon: "M12 4v16M6 14l6 6 6-6", tile: "bg-mint text-brand" },
  verified: { icon: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4", tile: "bg-forest text-amber" },
  saved: { icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4", tile: "bg-lilac text-[#2a1f4d]" },
  system: { icon: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5", tile: "bg-sand text-muted" },
};

const tabs = ["All", "Unread", "Enquiries", "Saved homes"];

// UI only. Replace with the logged-in user's notifications, and protect this route.
export default function NotificationsPage() {
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-200 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">Notifications</h1>
            <p className="text-muted">{unread} unread</p>
          </div>
          <CustomButton type="button" className="cursor-pointer text-sm font-bold text-brand hover:text-brand-dark">
            Mark all as read
          </CustomButton>
        </div>

        <div className="flex gap-2 overflow-x-auto" role="tablist">
          {tabs.map((t, i) => (
            <CustomButton
              key={t}
              type="button"
              role="tab"
              aria-selected={i === 0}
              className={`min-h-10 flex-none cursor-pointer rounded-full px-4 text-sm font-bold ${i === 0 ? "bg-ink text-white" : "bg-white text-muted hover:text-ink"}`}
            >
              {t}
            </CustomButton>
          ))}
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            icon={<PathIcon d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" size={28} />}
            title="You’re all caught up"
            message="Enquiries, price drops and updates on your saved homes will show up here."
          />
        ) : (
        <ul className="flex flex-col gap-2">
          {notifications.map((n) => (
            <li key={n.id}>
              <Link
                href={n.href}
                className={`flex items-start gap-4 rounded-card p-4 transition hover:-translate-y-0.5 sm:p-5 ${n.unread ? "bg-white" : "bg-white/60"}`}
              >
                <span className={`flex size-11 flex-none items-center justify-center rounded-full ${kindStyle[n.kind].tile}`}>
                  <PathIcon d={kindStyle[n.kind].icon} size={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className={n.unread ? "font-bold" : "font-semibold text-[#33403a]"}>{n.title}</span>
                    {n.unread && <span className="mt-1.5 size-2.5 flex-none rounded-full bg-danger" aria-label="Unread" />}
                  </span>
                  <span className="text-sm text-muted">{n.body}</span>
                  <span className="text-[13px] text-muted">{n.time}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
