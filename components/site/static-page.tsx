import Navbar from "./navbar";
import Footer from "./footer";

interface StaticPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}

// Shell for About / Contact / Privacy / Terms.
export default function StaticPage({ eyebrow, title, intro, children }: StaticPageProps) {
  return (
    <>
      <Navbar />
      <section className="bg-forest text-white">
        <div className="mx-auto flex max-w-200 flex-col gap-4 px-6 pt-12 pb-14">
          <span className="text-sm font-bold tracking-wide text-amber uppercase">{eyebrow}</span>
          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[52px]">{title}</h1>
          <p className="max-w-150 text-[17px] leading-relaxed text-pale">{intro}</p>
        </div>
      </section>
      <main className="mx-auto flex w-full max-w-200 flex-1 flex-col gap-6 px-6 pt-10 pb-18">{children}</main>
      <Footer />
    </>
  );
}

// Long-form text block used by the legal pages.
export const ProseSection = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-3 rounded-card bg-white p-6">
    <h2 className="font-display text-2xl font-extrabold">{heading}</h2>
    <div className="flex flex-col gap-3 leading-[1.7] text-[#33403a]">{children}</div>
  </section>
);
