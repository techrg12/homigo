"use client";

import { ForgotFormType } from "../type/formTypes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotAction } from "@/actions/authActions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { forgotSchema } from "@/lib/schemas/forgotSchema";
import CustomButton from "@/components/ui/customButton";

const ForgotForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormType>({
    mode: "onChange",
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (data: ForgotFormType) => {
    const res = await forgotAction(data);
    if (res.success) {
      toast.success(res.message);
      router.push("/");
      router.refresh();
      return;
    }
    if (res.message) {
      toast.error(res.message);
    }
  };

  return (
    <form
      className="flex w-full max-w-105 flex-col gap-5"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-4xl font-extrabold">Forgot Your Password?</h2>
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

      <CustomButton
        type="submit"
        disabled={isSubmitting}
        className="min-h-14 rounded-field bg-brand text-base font-extrabold text-white transition hover:bg-brand-dark"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </CustomButton>

    </form>
  );
};

export default ForgotForm;
