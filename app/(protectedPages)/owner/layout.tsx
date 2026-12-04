import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function OwnerLayout({ children }: LayoutProps<"/owner">) {
  const user = await getCurrentUser();
    if(user?.role !== "owner"){
    redirect("/profile");
  }
  return children;
}
