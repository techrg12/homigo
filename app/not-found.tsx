import Link from "next/link";

const PageNotFound = () => {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 bg-forest px-8 text-center text-white">
      <p className="font-display text-7xl font-extrabold text-amber">404</p>
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Page not found</h1>
      <p className="max-w-md text-pale">
        This page may have been removed, or the URL is wrong.
      </p>
      <Link
        href="/"
        className="rounded-full bg-amber px-6 py-3 font-bold text-ink transition hover:brightness-95"
      >
        Go to home
      </Link>
    </section>
  );
};

export default PageNotFound;
