import type { Metadata } from "next";
import AuthPanel from "@/components/auth/auth-panel";
import ForgotForm from "@/components/forms/forgotForm";

export const metadata: Metadata = {
  title: "Forgot Password | Homigo",
};

const Forgot = () => {
  return (
    <div className="flex min-h-screen flex-wrap content-start md:content-normal">
      <AuthPanel
        title="Forgot it?"
        highlight="Happens to everyone."
        subtitle="Enter your email and we'll send you a link to reset your password."
      />

      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-10 md:py-12">
        <ForgotForm />
      </section>
    </div>
  );
}

export default Forgot
