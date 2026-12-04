"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Modal from "../ui/modal";
import OtpInput, { emptyOtp, OTP_LENGTH } from "../ui/otp-input";
import { resendOtpAction, verifyEmailAction } from "@/actions/authActions";
import CustomButton from "@/components/ui/customButton";

const RESEND_SECONDS = 30;

interface VerifyEmailModalProps {
  open: boolean;
  email: string;
  onClose: () => void;
  // Runs after the code is accepted, e.g. to log the user in.
  onVerified: () => Promise<void> | void;
}

// The OTP is already sent before this opens (on signup, or by loginAction).
export default function VerifyEmailModal({ open, email, onClose, onVerified }: VerifyEmailModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Verify your email">
      {/* Mounted only while open, so every open starts with an empty code and a fresh timer. */}
      {open && <VerifyEmailForm email={email} onVerified={onVerified} />}
    </Modal>
  );
}

function VerifyEmailForm({ email, onVerified }: Pick<VerifyEmailModalProps, "email" | "onVerified">) {
  const [code, setCode] = useState<string[]>(emptyOtp);
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (seconds === 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    const otp = code.join("");
    if (otp.length < OTP_LENGTH) {
      setError(`Enter all ${OTP_LENGTH} digits`);
      return;
    }

    setVerifying(true);
    const res = await verifyEmailAction(email, otp);
    if (!res.success) {
      setError(res.message);
      setVerifying(false);
      return;
    }
    await onVerified();
    setVerifying(false);
  };

  const resend = async () => {
    const res = await resendOtpAction(email);
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    setCode(emptyOtp());
    setError("");
    setSeconds(RESEND_SECONDS);
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={verify}>
      <p className="text-[15px] text-muted">
        We sent a {OTP_LENGTH}-digit code to <b className="break-all text-ink">{email}</b>. It
        expires in 10 minutes.
      </p>

      <div className="flex flex-col gap-2">
        <OtpInput value={code} onChange={setCode} autoFocus />
        {error && <p className="err">{error}</p>}
      </div>

      <CustomButton
        type="submit"
        disabled={verifying}
        className="min-h-14 cursor-pointer rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {verifying ? "Verifying..." : "Verify email"}
      </CustomButton>

      <p className="text-center text-sm text-muted">
        {seconds > 0 ? (
          <>Resend code in 0:{String(seconds).padStart(2, "0")}</>
        ) : (
          <CustomButton
            type="button"
            onClick={resend}
            className="cursor-pointer font-bold text-brand hover:text-brand-dark"
          >
            Resend code
          </CustomButton>
        )}
      </p>
    </form>
  );
}
