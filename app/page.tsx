import Link from "next/link";
import Logo from "@/components/site/logo";

const homeTypes = [
  {
    name: "Homes for sale",
    detail: "Find a place to call your own.",
    color: "bg-mint",
    accent: "text-brand",
    mark: "01",
  },
  {
    name: "Homes for rent",
    detail: "A better fit for your next chapter.",
    color: "bg-[#f5d9c8]",
    accent: "text-[#8f4529]",
    mark: "02",
  },
  {
    name: "Plots and land",
    detail: "Make room for what comes next.",
    color: "bg-lilac",
    accent: "text-[#5b4b8a]",
    mark: "03",
  },
];

export default function Home() {
  return (
    <>
      <header className="border-b border-line bg-sand">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-300 items-center justify-between gap-6 px-6 py-4"
        >
          <Logo variant="dark" />
          <div className="hidden items-center gap-8 text-sm font-bold text-muted sm:flex">
            <Link className="transition hover:text-brand" href="#homes">
              Explore homes
            </Link>
            <Link className="transition hover:text-brand" href="#how-it-works">
              How it works
            </Link>
          </div>
          <Link
            className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition hover:bg-brand"
            href="#owners"
          >
            List your property
          </Link>
        </nav>
      </header>

      <main>
        <section className="overflow-hidden bg-forest text-white">
          <div className="mx-auto grid max-w-300 items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
            <div className="flex flex-col items-start gap-6">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-pale">
                A simpler way to find home
              </span>
              <h1 className="font-display text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                Find a place you’ll{" "}
                <span className="text-amber">love coming back to.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-pale">
                Explore homes for sale and rent, and connect directly with the
                people who know them best.
              </p>
              <Link
                className="rounded-full bg-amber px-6 py-4 font-extrabold text-forest transition hover:brightness-95"
                href="#homes"
              >
                Explore your options <span aria-hidden="true">↓</span>
              </Link>
              <p className="text-sm font-medium text-pale">
                No brokerage. More direct conversations.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto h-80 w-full max-w-lg sm:h-105"
            >
              <div className="absolute top-0 left-0 flex h-[68%] w-[62%] items-end justify-center overflow-hidden rounded-[28px] bg-amber text-forest">
                <svg
                  className="h-[82%] w-[88%]"
                  viewBox="0 0 200 160"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  <path d="M20 160V70l60-45 60 45v90M140 160V95h40v65M68 160v-30h24v30M150 110h20M150 125h20" />
                  <rect x="45" y="85" width="25" height="25" />
                  <rect x="90" y="85" width="25" height="25" />
                </svg>
              </div>
              <div className="absolute top-8 right-0 flex h-[48%] w-[34%] items-end justify-center overflow-hidden rounded-[28px] bg-clay text-[#3a1a0e]">
                <svg
                  className="h-[84%] w-[80%]"
                  viewBox="0 0 100 160"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  <rect x="15" y="20" width="70" height="140" />
                  <path d="M30 40h12M58 40h12M30 62h12M58 62h12M30 84h12M58 84h12M30 106h12M58 106h12M42 160v-28h16v28" />
                </svg>
              </div>
              <div className="absolute right-[5%] bottom-0 flex h-[38%] w-[58%] items-end justify-center overflow-hidden rounded-[28px] bg-sage text-forest">
                <svg
                  className="h-[76%] w-[90%]"
                  viewBox="0 0 240 110"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  <path d="M10 110V55h90V30h70l60 30v50M185 110V80h26v30" />
                  <rect x="30" y="70" width="30" height="20" />
                  <rect x="120" y="50" width="34" height="22" />
                </svg>
              </div>
              <div className="absolute bottom-8 left-0 rounded-2xl bg-white px-5 py-4 text-ink shadow-xl">
                <p className="font-bold">A home that feels like yours</p>
                <p className="mt-1 text-sm text-muted">Start with what matters.</p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="homes-heading"
          className="mx-auto flex max-w-300 flex-col gap-8 px-6 py-16 md:py-20"
          id="homes"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-extrabold tracking-[0.12em] text-brand">
              FIND YOUR KIND OF HOME
            </p>
            <h2
              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
              id="homes-heading"
            >
              A good place to start.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Whether you’re ready to settle in or just looking around, make
              your next move at your own pace.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {homeTypes.map((type) => (
              <article
                className={`flex min-h-56 flex-col justify-between rounded-card p-6 sm:p-8 ${type.color}`}
                key={type.name}
              >
                <span className={`text-sm font-extrabold ${type.accent}`}>
                  {type.mark}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold">
                    {type.name}
                  </h3>
                  <p className="mt-2 text-muted">{type.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="how-heading"
          className="border-y border-line bg-white"
          id="how-it-works"
        >
          <div className="mx-auto grid max-w-300 gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-20">
            <div>
              <p className="mb-3 text-sm font-extrabold tracking-[0.12em] text-brand">
                HOME SEARCH, MADE HUMAN
              </p>
              <h2
                className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
                id="how-heading"
              >
                Less searching. More belonging.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-muted">
              Homigo brings home seekers and property owners closer together.
              Browse at your pace, ask the questions that matter, and find a
              place that feels right for you.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-300 px-6 py-16 md:py-20" id="owners">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-card bg-amber p-8 md:p-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-extrabold text-ink sm:text-4xl">
                Have a place to share?
              </h2>
              <p className="mt-3 text-lg text-[#3a2a05]">
                Help someone find their next home. List your property on Homigo.
              </p>
            </div>
            <span className="rounded-full bg-ink px-6 py-4 font-bold text-white">
              Owner listings coming soon
            </span>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-6 py-6">
          <Logo variant="dark" />
          <p className="text-sm text-muted">
            A little closer to finding home.
          </p>
        </div>
      </footer>
    </>
  );
}
