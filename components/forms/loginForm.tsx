"use client";

import Link from "next/link";
import PasswordInput from "../auth/password-input";
import { PhoneIcon } from "@/components/ui/icons";
import { loginSchema } from "@/lib/schemas/loginSchema";
import { LoginFormData } from "../type/formTypes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAction } from "@/actions/authActions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import VerifyEmailModal from "../auth/verify-email-modal";
import CustomButton from "@/components/ui/customButton";

const LoginForm = () => {
  const router = useRouter();
  // Credentials kept only in memory so we can log in right after the email is verified.
  const [pendingLogin, setPendingLogin] = useState<LoginFormData | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema), 
    mode: "onChange",
    defaultValues: {
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const res = await loginAction(data);
    if (res.success) {
      toast.success(res.message);
      router.push("/");
      router.refresh();
      return;
    }
    if (res.needsVerification) {
      setPendingLogin(data);
      return;
    }
    if (res.message) {
      toast.error(res.message);
    }
  };

  const onVerified = async () => {
    if (!pendingLogin) return;
    setPendingLogin(null);
    await onSubmit(pendingLogin);
  };

  return (
    <>
      <form
        className="flex w-full max-w-105 flex-col gap-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-4xl font-extrabold">Log in</h2>
          <p className="text-[15px] text-muted">
            New here?{" "}
            <Link
              href="/signup"
              className="font-bold text-brand hover:text-brand-dark"
            >
              Create an account
            </Link>
          </p>
        </div>

        <label className="flex flex-col gap-2 text-sm font-semibold">
          Email
          <input
            type="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            placeholder="you@example.com"
            autoComplete="email"
            className="field-input"
          />
          {errors.email && <p className="err">{errors.email.message}</p>}
        </label>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="password" className="text-sm font-semibold">
              Password
            </label>
            <Link
              href="/forgot"
              className="text-[13px] font-semibold text-brand hover:text-brand-dark"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            {...register("password")}
            error={errors.password?.message}
            placeholder="Minimum 8 characters"
            autoComplete="current-password"
          />
          {errors.password && <p className="err">{errors.password.message}</p>}
        </div>

        <label className="flex min-h-8 items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            {...register("rememberMe")}
            className="size-4.5 accent-brand"
          />
          Keep me logged in for 7 days
        </label>

        <CustomButton
          type="submit"
          disabled={isSubmitting}
          className="min-h-14 rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </CustomButton>

        <div className="flex items-center gap-3 text-[13px] text-muted">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>

        <Link
          href="/login/phone"
          className="flex min-h-13 items-center justify-center gap-2.5 rounded-field border-[1.5px] border-line bg-white text-[15px] font-bold transition hover:border-ink"
        >
          <PhoneIcon size={18} />
          Continue with phone OTP
        </Link>
      </form>

      <VerifyEmailModal
        open={pendingLogin !== null}
        email={pendingLogin?.email ?? ""}
        onClose={() => setPendingLogin(null)}
        onVerified={onVerified}
      />
    </>
  );
};

export default LoginForm;
