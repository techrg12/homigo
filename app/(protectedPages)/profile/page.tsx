import type { Metadata } from "next";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PasswordInput from "@/components/auth/password-input";
import CountryCodeSelect from "@/components/ui/country-code-select";
import ConfirmButton from "@/components/ui/confirm-button";
import BecomeOwnerButton from "@/components/owner/becomeOwnerButton";
import { getCurrentUser } from "@/lib/session";
import CustomButton from "@/components/ui/customButton";

export const metadata: Metadata = {
  title: "Your profile | Homigo",
};

// UI only. Forms are prefilled from the session; saving needs update-profile
// and change-password actions. Protect this route (logged-in users only).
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

        <form className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">Personal details</h2>
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              First name
              <input type="text" name="first_name" defaultValue={firstName} className="field-input" />
            </label>
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              Last name
              <input type="text" name="last_name" defaultValue={lastName} className="field-input" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Email
            <input type="email" name="email" defaultValue={user?.email ?? ""} disabled className="field-input opacity-60" />
            <span className="text-[13px] font-medium text-muted">Email can’t be changed here.</span>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Phone
            <span className="flex overflow-hidden rounded-field border-[1.5px] border-line bg-white focus-within:border-brand focus-within:shadow-[0_0_0_4px_var(--color-mint)]">
              <CountryCodeSelect name="countryCode" />
              <input
                type="tel"
                name="phone"
                defaultValue={user?.phone?.replace(/^\+91/, "") ?? ""}
                placeholder="98765 43210"
                className="min-w-0 flex-1 px-4 py-3.5 text-base font-medium outline-none"
              />
            </span>
          </label>
          <CustomButton
            type="submit"
            className="min-h-13 cursor-pointer self-start rounded-field bg-brand px-6 font-bold text-white transition hover:bg-brand-dark"
          >
            Save changes
          </CustomButton>
        </form>

        <form className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">Change password</h2>
          <div className="flex flex-col gap-2">
            <label htmlFor="currentPassword" className="text-sm font-semibold">Current password</label>
            <PasswordInput id="currentPassword" name="currentPassword" autoComplete="current-password" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="newPassword" className="text-sm font-semibold">New password</label>
            <PasswordInput id="newPassword" name="newPassword" placeholder="Minimum 8 characters" autoComplete="new-password" />
          </div>
          <label className="flex min-h-8 items-center gap-2.5 text-sm">
            <input type="checkbox" name="revokeOtherSessions" defaultChecked className="size-4.5 accent-brand" />
            Log out of other devices
          </label>
          <CustomButton
            type="submit"
            className="min-h-13 cursor-pointer self-start rounded-field border-[1.5px] border-ink px-6 font-bold"
          >
            Update password
          </CustomButton>
        </form>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-card border-[1.5px] border-[#f2c4c7] bg-white p-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-xl font-extrabold text-danger">Delete account</h2>
            <p className="text-sm text-muted">Removes your profile, saved homes and listings. This can’t be undone.</p>
          </div>
          <ConfirmButton
            label="Delete account"
            title="Delete your account?"
            message="Your profile, saved homes, enquiries and listings will be permanently removed. You’ll be logged out right away."
            confirmLabel="Yes, delete my account"
            className="min-h-11 cursor-pointer rounded-full bg-danger px-5 text-sm font-bold text-white"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
