import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/site/logo";

export const metadata: Metadata = {
  title: "Frequently asked questions | Homigo",
  description:
    "Learn how to find a home, contact property owners, and use Homigo.",
};

const questions = [
  {
    question: "What is Homigo?",
    answer:
      "Homigo helps people explore homes for sale or rent and connect directly with property owners.",
  },
  {
    question: "Do I need to pay brokerage to contact an owner?",
    answer:
      "Homigo is designed to help home seekers and owners connect directly. Any terms or fees agreed for a property should be discussed with its owner before proceeding.",
  },
  {
    question: "How do I ask about a property?",
    answer:
      "Open a listing and use its enquiry details to contact the owner. Ask questions about availability, price, documents, and arrange a visit before making a decision.",
  },
  {
    question: "Can I list a property on Homigo?",
    answer:
      "Yes. Property owners can create an account and add a listing with its details, price, and photos.",
  },
  {
    question: "What should I check before renting or buying?",
    answer:
      "Visit the property, verify ownership and documents independently, confirm the full costs and terms in writing, and never transfer money before you are comfortable with your checks.",
  },
];

export default function FaqPage() {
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
          <div className="mx-auto flex max-w-300 flex-col gap-5 px-6 py-16 md:py-20">
            <p className="text-sm font-extrabold tracking-[0.12em] text-amber">
              HOMIGO HELP
            </p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl">
              Good questions make for{" "}
              <span className="text-amber">better moves.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-pale">
              Find a few answers to help you get started on Homigo.
            </p>
          </div>
        </section>

        <section
          aria-label="Frequently asked questions"
          className="mx-auto flex w-full max-w-300 flex-col gap-4 px-6 py-12 md:py-16"
        >
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-card border border-line bg-white p-5 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold marker:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="flex size-8 flex-none items-center justify-center rounded-full bg-mint text-brand transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl pt-4 leading-relaxed text-muted">
                {answer}
              </p>
            </details>
          ))}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card bg-amber p-6 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-extrabold">
                Ready to explore?
              </h2>
              <p className="mt-1 text-ink/80">
                Start with the kind of home you have in mind.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 font-bold text-white transition hover:bg-brand"
            >
              Explore Homigo
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
