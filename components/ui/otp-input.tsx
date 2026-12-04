"use client";

import { useEffect, useRef } from "react";

export const OTP_LENGTH = 6;

interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  autoFocus?: boolean;
}

// One box per digit. Typing moves forward, Backspace on an empty box moves back,
// and pasting a full code fills every box.
export default function OtpInput({ value, onChange, autoFocus }: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (autoFocus) inputs.current[0]?.focus();
  }, [autoFocus]);

  const setDigit = (i: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    onChange(value.map((d, j) => (j === i ? digit : d)));
    if (digit && i < OTP_LENGTH - 1) inputs.current[i + 1]?.focus();
  };

  const onPaste = (e: React.ClipboardEvent) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!digits) return;
    e.preventDefault();
    onChange(Array.from({ length: OTP_LENGTH }, (_, i) => digits[i] ?? ""));
    inputs.current[Math.min(digits.length, OTP_LENGTH - 1)]?.focus();
  };

  return (
    <fieldset className="flex justify-between gap-2" onPaste={onPaste}>
      <legend className="sr-only">{OTP_LENGTH}-digit code</legend>
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={digit}
          aria-label={`Digit ${i + 1}`}
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !digit && i > 0) inputs.current[i - 1]?.focus();
          }}
          className="size-12 min-w-0 rounded-field border-[1.5px] border-line bg-white text-center font-display text-2xl font-extrabold outline-none focus:border-brand focus:shadow-[0_0_0_4px_var(--color-mint)] sm:size-14"
        />
      ))}
    </fieldset>
  );
}

export const emptyOtp = () => Array<string>(OTP_LENGTH).fill("");
