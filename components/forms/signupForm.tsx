"use client";

import Link from "next/link";
import RolePicker from "../auth/role-picker";
import PasswordInput from "../auth/password-input";
import CountryCodeSelect from "../ui/country-code-select";
import { signupSchema } from "@/lib/schemas/signupSchema";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAccountAction } from "@/actions/authActions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
// Email OTP verification is off for now:
// import { useState } from "react";
// import VerifyEmailModal from "../auth/verify-email-modal";
// import { loginAction } from "@/actions/authActions";
import CustomButton from "@/components/ui/customButton";

type SignupFormData = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const router = useRouter();
  // Credentials kept only in memory so we can log in right after the email is verified.
  // const [pendingLogin, setPendingLogin] = useState<{ email: string; password: string } | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      role: "user"
    }
  });

  const onSubmit = async (data: SignupFormData) => {
    const res = await createAccountAction(data);
    if (res.success) {
      // Sign up already logs the user in, so go straight to home.
      // setPendingLogin({ email: data.email, password: data.password });
      toast.success("Welcome to Homigo!");
      router.push("/");
      router.refresh();
      return;
    }

    // Server ke field errors (jaise phone/email already registered) field ke neeche dikhao
    if (res.errors) {
      for (const [field, messages] of Object.entries(res.errors)) {
        setError(field as keyof SignupFormData, { message: messages?.[0] });
      }
    }
    if (res.message) {
      toast.error(res.message);
    }
  };

  // const onVerified = async () => {
  //   if (!pendingLogin) return;
  //   const res = await loginAction({ ...pendingLogin, rememberMe: true });
  //   setPendingLogin(null);
  //   if (!res.success) {
  //     // Verified, but auto login failed: send them to log in manually.
  //     toast.success("Email verified! Please log in.");
  //     router.push("/login");
  //     return;
  //   }
  //   toast.success("Welcome to Homigo!");
  //   router.push("/");
  //   router.refresh();
  // };

  return (
    <>
      <form
        className="flex w-full max-w-130 flex-col gap-4.5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-4xl font-extrabold">
            Create your account
          </h2>
          <p className="text-[15px] text-muted">
            Already have one?{" "}
            <Link
              href="/login"
              className="font-bold text-brand hover:text-brand-dark"
            >
              Log in
            </Link>
          </p>
        </div>

        <RolePicker onChange={(role) => setValue("role", role)} />

        <div className="flex flex-wrap gap-3">
          <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
            First name
            <input
              {...register("first_name")}
              aria-invalid={!!errors.first_name}
              type="text"
              placeholder="First name"
              className="field-input"
            />
            {errors.first_name && (
              <p id="first_name-error" className="err">
                {errors.first_name.message}
              </p>
            )}
          </label>
          <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
            Last name
            <input
              type="text"
              {...register("last_name")}
              aria-invalid={!!errors.last_name}
              placeholder="Last name"
              className="field-input"
            />
            {errors.last_name && (
              <p className="err">{errors.last_name.message}</p>
            )}
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm font-semibold">
          Email
          <input
            type="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            placeholder="email address"
            className="field-input"
          />
          {errors.email && <p className="err">{errors.email.message}</p>}
        </label>

        <label className="flex flex-col gap-2 text-sm font-semibold">
          Phone
          <span className="flex overflow-hidden rounded-field border-[1.5px] border-line bg-white focus-within:border-brand focus-within:shadow-[0_0_0_4px_var(--color-mint)] has-[[aria-invalid=true]]:border-danger">
            {/* UI only: not registered yet, and createAccountAction still prefixes +91 */}
            <CountryCodeSelect name="countryCode" />
            <input
              type="tel"
              {...register("phone")}
              aria-invalid={!!errors.phone}
              placeholder="98765 43210"
              className="min-w-0 flex-1 px-4 py-3.5 text-base font-medium outline-none"
            />
          </span>
          {errors.phone && <p className="err">{errors.phone.message}</p>}
        </label>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-semibold">
            Password
          </label>
          <PasswordInput
            id="password"
            {...register("password")}
            error={errors.password?.message}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
          />
          {errors.password && (
            <p id="password-error" className="err">
              {errors.password.message}
            </p>
          )}
        </div>

        <CustomButton
          type="submit"
          className="min-h-14 rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create account"}
        </CustomButton>

        <p className="text-center text-[13px] text-muted">
          By continuing you agree to the{" "}
          <Link href="/terms" className="text-brand underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-brand underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>

      {/* Email OTP popup, off for now
      <VerifyEmailModal
        open={pendingLogin !== null}
        email={pendingLogin?.email ?? ""}
        onClose={() => setPendingLogin(null)}
        onVerified={onVerified}
      />
      */}
    </>
  );
};

export default SignupForm;
