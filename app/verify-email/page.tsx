import type { Metadata } from "next";
import Link from "next/link";
import AuthPanel from "@/components/auth/auth-panel";
import { AlertIcon, CheckIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

export const metadata: Metadata = {
  title: "Verify your email | Homigo",
};

// UI only. Three states via ?status=: "sent" (default, after signup),
// "success" (link clicked) and "expired" (old/used link).
// Enable it with emailAndPassword.requireEmailVerification + emailVerification.sendVerificationEmail.
export default async function VerifyEmailPage({ searchParams }: PageProps<"/verify-email">) {
  const { status } = await searchParams;

  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <AuthPanel
        title="One last step."
        highlight="Confirm it’s you."
        subtitle="Verifying your email keeps your account safe and lets owners trust your enquiries."
      />

      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-10 md:py-12">
        <div className="flex w-full max-w-105 flex-col items-start gap-5">
          {status === "success" ? (
            <>
              <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">
                <CheckIcon size={30} strokeWidth={2.6} />
              </span>
              <h2 className="font-display text-4xl font-extrabold">Email verified</h2>
              <p className="text-[15px] text-muted">Your account is ready. Start saving homes and contacting owners.</p>
              <Link
                href="/"
                className="flex min-h-14 w-full items-center justify-center rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
              >
                Continue to Homigo
              </Link>
            </>
          ) : status === "expired" ? (
            <>
              <span className="flex size-16 items-center justify-center rounded-full bg-[#fce8e9] text-danger">
                <AlertIcon size={30} />
              </span>
              <h2 className="font-display text-4xl font-extrabold">Link expired</h2>
              <p className="text-[15px] text-muted">This verification link is old or has already been used. Get a fresh one below.</p>
              <CustomButton
                type="button"
                className="min-h-14 w-full cursor-pointer rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
              >
                Send a new link
              </CustomButton>
            </>
          ) : (
            <>
              <span className="flex size-16 items-center justify-center rounded-full bg-amber text-forest">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 6h18v12H3z" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <h2 className="font-display text-4xl font-extrabold">Check your inbox</h2>
              <p className="text-[15px] text-muted">
                We sent a verification link to <b className="text-ink">[user’s email]</b>. Click it to activate your account.
              </p>
              <ul className="flex flex-col gap-1.5 text-sm text-muted">
                <li>• The link expires in 1 hour.</li>
                <li>• Can’t find it? Check spam or promotions.</li>
              </ul>
              <CustomButton
                type="button"
                className="min-h-14 w-full cursor-pointer rounded-field border-[1.5px] border-ink text-base font-bold"
              >
                Resend email
              </CustomButton>
              <p className="text-[15px] text-muted">
                Wrong email?{" "}
                <Link href="/signup" className="font-bold text-brand hover:text-brand-dark">
                  Sign up again
                </Link>
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
