import type { Metadata } from "next";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import ProfileForm from "@/components/forms/profileForm";
import PasswordForm from "@/components/forms/passwordForm";
import BecomeOwnerButton from "@/components/owner/becomeOwnerButton";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Your profile | Homigo",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  const firstName = user?.first_name ?? "";
  const lastName = user?.last_name ?? "";
  const initials = `${firstName[0] ?? ""}${lastName[0] ?? ""}` || "?";

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-200 flex-1 flex-col gap-6 px-6 pt-8 pb-18">
        <div className="flex flex-wrap items-center gap-5">
          <span className="flex size-20 items-center justify-center rounded-full bg-amber font-display text-3xl font-extrabold text-forest">
            {initials}
          </span>
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-4xl font-extrabold tracking-tight">
              {user ? `${firstName} ${lastName}` : "Your profile"}
            </h1>
            <span className="text-muted">
              {user?.email}
              {user?.role && (
                <span className="ml-2 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-brand-dark capitalize">{user.role}</span>
              )}
            </span>
          </div>
        </div>

        {/* Navbar links here (/profile#become-owner); scroll-mt keeps it clear of the sticky header */}
        {user?.role === "user" && (
          <section
            id="become-owner"
            className="flex scroll-mt-24 flex-wrap items-center justify-between gap-4 rounded-card bg-forest p-6 text-white"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-xl font-extrabold">Have a property to sell or rent?</h2>
              <p className="text-sm text-pale">Become an owner and list it free. Buyers contact you directly.</p>
            </div>
            <BecomeOwnerButton />
          </section>
        )}

        <ProfileForm
          firstName={firstName}
          lastName={lastName}
          email={user?.email ?? ""}
          phone={user?.phone?.replace(/^\+91/, "") ?? ""}
        />
        <PasswordForm />
      </main>
      <Footer />
    </>
  );
}
