"use client";

import { useState } from "react";
import CustomButton from "@/components/ui/customButton";

const roles = [
  { id: "user", title: "Buy or rent", sub: "Browse and save homes" },
  { id: "owner", title: "List my property", sub: "Sell or rent it out" },
] as const;

type Role = (typeof roles)[number]["id"];

interface RolePickerProps {
  onChange: (role: Role) => void;
}

export default function RolePicker({ onChange }: RolePickerProps) {
  const [role, setRole] = useState<Role>("user");

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold">I want to</legend>
      <div className="flex flex-wrap gap-2.5">
        {roles.map((r) => (
          <CustomButton
            key={r.id}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => {
              setRole(r.id);
              onChange(r.id);
            }}
            className={`flex min-h-16 flex-[1_1_200px] flex-col items-start gap-1 rounded-field border-2 px-4 py-3.5 text-left transition ${
              role === r.id ? "border-brand bg-mint" : "border-line bg-white hover:border-brand/50"
            }`}
          >
            <span className="text-[15px] font-extrabold">{r.title}</span>
            <span className="text-[13px] font-medium text-muted">{r.sub}</span>
          </CustomButton>
        ))}
      </div>
    </fieldset>
  );
}
