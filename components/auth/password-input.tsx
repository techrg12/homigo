"use client";

import { useState } from "react";
import CustomButton from "@/components/ui/customButton";

type PasswordInputProps = React.ComponentProps<"input"> & {
  error?: string;
};

export default function PasswordInput({
  error,
  className,
  ...rest
}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative flex">
      <input
        {...rest}
        type={show ? "text" : "password"}
        aria-invalid={!!error}
        className={`field-input pr-16! ${error ? "border-danger" : ""} ${className ?? ""}`}
      />
      <CustomButton
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute inset-y-1.5 right-1.5 rounded-[10px] bg-sand px-3 text-[13px] font-bold hover:bg-line"
      >
        {show ? "Hide" : "Show"}
      </CustomButton>
    </div>
  );
}
