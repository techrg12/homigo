import { SkeletonBlock } from "@/components/ui/skeletons";

export default function AuthLoading() {
  return (
    <div className="flex min-h-screen flex-wrap" aria-busy="true" aria-label="Loading">
      <section className="min-h-90 flex-[1_1_480px] bg-forest" />
      <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-12">
        <div className="flex w-full max-w-105 flex-col gap-5">
          <SkeletonBlock className="h-10 w-2/3" />
          <SkeletonBlock className="h-14" />
          <SkeletonBlock className="h-14" />
          <SkeletonBlock className="h-14" />
        </div>
      </section>
    </div>
  );
}
