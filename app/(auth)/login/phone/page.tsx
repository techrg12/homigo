import type { Metadata } from "next";
import AuthPanel from "@/components/auth/auth-panel";
import PhoneOtpForm from "@/components/forms/phoneOtpForm";

export const metadata: Metadata = {
  title: "Log in with phone | Homigo",
};

export default function PhoneLoginPage() {
  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <AuthPanel
        title="No password?"
        highlight="No problem."
        subtitle="Log in with a one-time code sent to your phone."
      />
      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-10 md:py-12">
        <PhoneOtpForm />
      </section>
    </div>
  );
}
