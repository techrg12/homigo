"use client";

import Link from "next/link";
import { AlertIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

// Shown when a page throws while rendering. `reset` re-tries the render.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 bg-forest px-8 text-center text-white">
      <span className="flex size-16 items-center justify-center rounded-full bg-amber text-forest">
        <AlertIcon size={30} />
      </span>
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Something went wrong</h1>
      <p className="max-w-md text-pale">
        We couldn’t load this page. It’s probably temporary — try again in a moment.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <CustomButton
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-full bg-amber px-6 py-3 font-bold text-ink transition hover:brightness-95"
        >
          Try again
        </CustomButton>
        <Link href="/" className="rounded-full border border-white/35 px-6 py-3 font-bold text-white hover:bg-white/10">
          Go to home
        </Link>
      </div>
    </section>
  );
}
