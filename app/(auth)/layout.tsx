import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

// Logged-in users don't need login/signup/forgot pages, so send them home.
export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();
  if (user) {
    redirect("/");
  }

  return children;
}
