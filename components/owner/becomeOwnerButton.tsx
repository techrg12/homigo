"use client";

import { becomeOwnerAction } from "@/actions/ownerActions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import CustomButton from "../ui/customButton";

const BecomeOwnerButton = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onClick = async () => {
    setLoading(true);
    try {
      const res = await becomeOwnerAction();
      if (!res.success) {
        toast.error(res.message);
        return;
      }
      router.push("/post-properties");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomButton
      classType="amber"
      loading={loading}
      loadingText="Updating..."
      onClick={onClick}
    >
      Become an Owner
    </CustomButton>
  );
};
export default BecomeOwnerButton;
