"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateProfileAction } from "@/actions/profileActions";
import CustomButton from "@/components/ui/customButton";

interface ProfileFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export default function ProfileForm({ firstName, lastName, email, phone }: ProfileFormProps) {
  const router = useRouter();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const res = await updateProfileAction({
      first_name: String(data.get("first_name")),
      last_name: String(data.get("last_name")),
      phone: String(data.get("phone")),
    });
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    router.refresh();
  };

  return (
    <form method="post" onSubmit={submit} className="flex flex-col gap-4 rounded-card bg-white p-6">
      <h2 className="font-display text-2xl font-extrabold">Personal details</h2>
      <div className="flex flex-wrap gap-3">
        <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
          First name
          <input type="text" name="first_name" defaultValue={firstName} className="field-input" />
        </label>
        <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
          Last name
          <input type="text" name="last_name" defaultValue={lastName} className="field-input" />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Email
        <input type="email" defaultValue={email} disabled className="field-input opacity-60" />
        <span className="text-[13px] font-medium text-muted">Email can’t be changed here.</span>
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Phone (+91)
        <input type="tel" name="phone" defaultValue={phone} placeholder="98765 43210" className="field-input" />
      </label>
      <CustomButton type="submit" className="min-h-13 cursor-pointer self-start rounded-field bg-brand px-6 font-bold text-white transition hover:bg-brand-dark">
        Save changes
      </CustomButton>
    </form>
  );
}
