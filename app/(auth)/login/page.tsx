import type { Metadata } from "next";
import Logo from "@/components/site/logo";
import LoginForm from "@/components/forms/loginForm";

export const metadata: Metadata = {
  title: "Log in | Homigo",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <section className="relative flex flex-[1_1_480px] flex-col justify-between gap-6 overflow-hidden bg-forest px-6 py-8 text-white md:min-h-90 md:gap-10 md:px-12 md:py-10">
        <Logo />

        <div className="flex max-w-115 flex-col gap-4">
          <h1 className="font-display text-[32px] leading-[1.05] font-extrabold tracking-tight sm:text-[44px] md:text-[52px]">
            Welcome back.{" "}
            <span className="text-amber">Your shortlist is waiting.</span>
          </h1>
          <p className="text-[15px] leading-relaxed text-pale md:text-[17px]">
            Log in to see saved homes, track enquiries and manage your listings.
          </p>
        </div>

        <div className="hidden items-end gap-3 md:flex" aria-hidden="true">
          <div className="flex h-37.5 w-30 items-end justify-center rounded-card bg-amber text-forest">
            <svg
              width="80%"
              height="80%"
              viewBox="0 0 100 120"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinejoin="round"
            >
              <path d="M15 120V25h70v95M30 40h12M58 40h12M30 62h12M58 62h12M30 84h12M58 84h12M42 120V100h16v20" />
            </svg>
          </div>
          <div className="flex h-27.5 w-37.5 items-end justify-center rounded-card bg-clay text-[#3a1a0e]">
            <svg
              width="84%"
              height="80%"
              viewBox="0 0 140 90"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinejoin="round"
            >
              <path d="M10 90V45l60-38 60 38v45M55 90V62h30v28" />
            </svg>
          </div>
          <div className="h-20 w-25 rounded-card bg-sage" />
        </div>
      </section>

      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-10 md:py-12">
        <LoginForm />
      </section>
    </div>
  );
}
