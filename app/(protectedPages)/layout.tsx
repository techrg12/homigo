import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

// Every page in this group needs a logged-in user.
export default async function ProtectedPagesLayout({ children }: LayoutProps<"/owner">) {
  const user = await getCurrentUser();
  if(!user){
    redirect("/login");
  }
  return children;
}
