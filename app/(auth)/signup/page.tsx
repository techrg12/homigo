import type { Metadata } from "next";
import Logo from "@/components/site/logo";
import { CheckIcon } from "@/components/ui/icons";
import SignupForm from "@/components/forms/signupForm";

export const metadata: Metadata = {
  title: "Create account | Homigo",
};

const perks = [
  "Zero brokerage",
  "Verified owners only",
  "List a property in 2 minutes",
];

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <section className="flex flex-[1_1_420px] flex-col justify-between gap-6 bg-amber px-6 py-8 md:min-h-90 md:gap-10 md:px-12 md:py-10">
        <Logo variant="dark" />

        <div className="flex max-w-110 flex-col gap-4">
          <h1 className="font-display text-[32px] leading-[1.05] font-extrabold tracking-tight sm:text-[44px] md:text-[50px]">
            Your next home starts with one account.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#3a2a05] md:text-[17px]">
            Save homes, talk to owners directly, or list your own property for
            free.
          </p>
        </div>

        <ul className="hidden flex-col gap-3.5 md:flex">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-3 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-full bg-forest text-amber">
                <CheckIcon size={16} strokeWidth={3} />
              </span>
              {perk}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-[1.3_1_520px] items-center justify-center px-6 py-10 md:py-12">
        <SignupForm />
      </section>
    </div>
  );
}
