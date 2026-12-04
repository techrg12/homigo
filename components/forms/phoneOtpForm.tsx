"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CountryCodeSelect from "../ui/country-code-select";
import OtpInput, { emptyOtp } from "../ui/otp-input";
import CustomButton from "@/components/ui/customButton";

const RESEND_SECONDS = 30;

// UI only. Step 1 should call an action that sends the SMS (e.g. Better Auth's
// phoneNumber plugin), step 2 should verify the code and create the session.
const PhoneOtpForm = () => {
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState<string[]>(emptyOtp);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (step !== "code" || seconds === 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, seconds]);

  const goToCode = () => {
    setStep("code");
    setSeconds(RESEND_SECONDS);
  };

  if (step === "phone") {
    return (
      <form
        className="flex w-full max-w-105 flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          goToCode();
        }}
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-4xl font-extrabold">Log in with phone</h2>
          <p className="text-[15px] text-muted">We’ll text you a 6-digit code.</p>
        </div>

        <label className="flex flex-col gap-2 text-sm font-semibold">
          Phone number
          <span className="flex overflow-hidden rounded-field border-[1.5px] border-line bg-white focus-within:border-brand focus-within:shadow-[0_0_0_4px_var(--color-mint)]">
            <CountryCodeSelect name="countryCode" />
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98765 43210"
              className="min-w-0 flex-1 px-4 py-3.5 text-base font-medium outline-none"
            />
          </span>
        </label>

        <CustomButton
          type="submit"
          className="min-h-14 cursor-pointer rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
        >
          Send code
        </CustomButton>

        <p className="text-center text-[15px] text-muted">
          Prefer email?{" "}
          <Link href="/login" className="font-bold text-brand hover:text-brand-dark">
            Log in with password
          </Link>
        </p>
      </form>
    );
  }

  return (
    <form className="flex w-full max-w-105 flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-4xl font-extrabold">Enter the code</h2>
        <p className="text-[15px] text-muted">
          Sent to <b className="text-ink">{phone || "your phone"}</b>.{" "}
          <CustomButton
            type="button"
            onClick={() => setStep("phone")}
            className="cursor-pointer font-bold text-brand hover:text-brand-dark"
          >
            Change
          </CustomButton>
        </p>
      </div>

      <OtpInput value={code} onChange={setCode} autoFocus />

      <CustomButton
        type="submit"
        className="min-h-14 cursor-pointer rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
      >
        Verify & log in
      </CustomButton>

      <p className="text-center text-sm text-muted">
        {seconds > 0 ? (
          <>Resend code in 0:{String(seconds).padStart(2, "0")}</>
        ) : (
          <CustomButton
            type="button"
            onClick={() => setSeconds(RESEND_SECONDS)}
            className="cursor-pointer font-bold text-brand hover:text-brand-dark"
          >
            Resend code
          </CustomButton>
        )}
      </p>
    </form>
  );
};

export default PhoneOtpForm;
