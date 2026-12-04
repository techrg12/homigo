import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/site/logo";

export const metadata: Metadata = {
  title: "How Homigo works",
  description:
    "Find a home or connect with an owner directly. See how Homigo makes the process simple.",
};

const steps = [
  {
    number: "01",
    title: "Choose what matters",
    description:
      "Start with the kind of home you need, where you want to live, and the details that fit your plans.",
  },
  {
    number: "02",
    title: "Explore real listings",
    description:
      "Compare homes at your own pace. Clear details help you understand each place before you reach out.",
  },
  {
    number: "03",
    title: "Talk directly",
    description:
      "Contact the owner to ask questions, arrange a visit, and decide on the next step together.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <header className="border-b border-line bg-sand">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-300 items-center justify-between gap-6 px-6 py-4"
        >
          <Logo variant="dark" />
          <Link
            href="/"
            className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition hover:bg-brand"
          >
            Back to home
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="bg-forest text-white">
          <div className="mx-auto flex max-w-300 flex-col gap-6 px-6 py-16 md:py-24">
            <p className="text-sm font-extrabold tracking-[0.12em] text-amber">
              A MORE DIRECT WAY HOME
            </p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl">
              Less searching in the dark.{" "}
              <span className="text-amber">More moving forward.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-pale">
              Homigo brings home seekers and property owners together, so you can
              focus on finding the right place and having a real conversation.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="steps-heading"
          className="mx-auto flex w-full max-w-300 flex-col gap-8 px-6 py-16 md:py-20"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-extrabold tracking-[0.12em] text-brand">
              THREE SIMPLE STEPS
            </p>
            <h2
              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
              id="steps-heading"
            >
              A clearer path to your next home.
            </h2>
          </div>

          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.number}
                className="flex min-h-64 flex-col gap-6 rounded-card border border-line bg-white p-6 sm:p-8"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-mint font-display text-lg font-extrabold text-brand">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto mb-16 flex w-full max-w-300 flex-col items-start gap-5 px-6">
          <div className="flex w-full flex-col gap-4 rounded-card bg-amber p-8 sm:p-10">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your next move starts with a conversation.
            </h2>
            <p className="max-w-2xl leading-relaxed text-ink/80">
              Browse at your own pace, ask what you need to know, and make the
              decision that feels right for you.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 font-bold text-white transition hover:bg-brand"
              >
                Explore Homigo
              </Link>
              <Link
                href="/faq"
                className="font-bold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
              >
                Read frequently asked questions
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
