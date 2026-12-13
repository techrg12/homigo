"use client";

import { toast } from "sonner";
import { changePasswordAction } from "@/actions/profileActions";
import PasswordInput from "@/components/auth/password-input";
import CustomButton from "@/components/ui/customButton";

export default function PasswordForm() {
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const res = await changePasswordAction(
      String(data.get("currentPassword")),
      String(data.get("newPassword")),
    );
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    form.reset();
  };

  return (
    // method="post" keeps passwords out of the URL even if JavaScript has not loaded yet.
    <form method="post" onSubmit={submit} className="flex flex-col gap-4 rounded-card bg-white p-6">
      <h2 className="font-display text-2xl font-extrabold">Change password</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="currentPassword" className="text-sm font-semibold">Current password</label>
        <PasswordInput id="currentPassword" name="currentPassword" autoComplete="current-password" required />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="newPassword" className="text-sm font-semibold">New password</label>
        <PasswordInput id="newPassword" name="newPassword" placeholder="Minimum 8 characters" autoComplete="new-password" required />
      </div>
      <CustomButton type="submit" className="min-h-13 cursor-pointer self-start rounded-field bg-brand px-6 font-bold text-white transition hover:bg-brand-dark">
        Change password
      </CustomButton>
    </form>
  );
}
