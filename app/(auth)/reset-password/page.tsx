import type { Metadata } from "next";
import Link from "next/link";
import AuthPanel from "@/components/auth/auth-panel";
import PasswordInput from "@/components/auth/password-input";
import CustomButton from "@/components/ui/customButton";

export const metadata: Metadata = {
  title: "Reset password | Homigo",
};

// UI only. Better Auth sends the user here with ?token=... in the URL;
// the form should call auth.api.resetPassword({ body: { newPassword, token } }).
export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <AuthPanel
        title="Almost there."
        highlight="Pick a new password."
        subtitle="Choose something you haven't used before. You'll be logged out of other devices."
      />

      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-10 md:py-12">
        <form className="flex w-full max-w-105 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-4xl font-extrabold">Set a new password</h2>
            <p className="text-[15px] text-muted">Minimum 8 characters.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-semibold">
              New password
            </label>
            <PasswordInput id="password" name="password" placeholder="Minimum 8 characters" autoComplete="new-password" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-sm font-semibold">
              Confirm password
            </label>
            <PasswordInput id="confirmPassword" name="confirmPassword" placeholder="Type it again" autoComplete="new-password" />
          </div>

          <CustomButton
            type="submit"
            className="min-h-14 cursor-pointer rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
          >
            Update password
          </CustomButton>

          <p className="text-center text-[15px] text-muted">
            Remembered it?{" "}
            <Link href="/login" className="font-bold text-brand hover:text-brand-dark">
              Back to login
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
}
