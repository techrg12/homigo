import type { Metadata } from "next";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import PropertyForm from "@/components/owner/property-form";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Post your property | Homigo",
};

// Owners only. Others are sent to the "Become an owner" section of their profile.
export default async function PostPropertyPage() {
  const user = await getCurrentUser();
  if (user?.role !== "owner") {
    redirect("/profile#become-owner");
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-wrap items-start gap-7 px-6 pt-8 pb-18">
        <PropertyForm mode="create" />
      </main>
      <Footer />
    </>
  );
}
