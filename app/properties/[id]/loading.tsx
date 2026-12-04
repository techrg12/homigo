import { NavbarSkeleton, SkeletonBlock } from "@/components/ui/skeletons";

export default function PropertyDetailLoading() {
  return (
    <>
      <NavbarSkeleton />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-7 px-6 pt-6 pb-18" aria-busy="true" aria-label="Loading">
        <SkeletonBlock className="h-4 w-64" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[210px_210px]">
          <SkeletonBlock className="col-span-2 h-80 rounded-3xl md:row-span-2 md:h-auto" />
          {Array.from({ length: 4 }, (_, i) => (
            <SkeletonBlock key={i} className="h-40 rounded-3xl md:h-auto" />
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-5">
          <div className="flex flex-[1_1_420px] flex-col gap-3">
            <SkeletonBlock className="h-7 w-72 rounded-full" />
            <SkeletonBlock className="h-11 w-full max-w-130" />
            <SkeletonBlock className="h-5 w-80" />
          </div>
          <SkeletonBlock className="h-24 w-56" />
        </div>
        <div className="flex flex-wrap gap-7">
          <div className="flex flex-[999_1_560px] flex-col gap-6">
            <SkeletonBlock className="h-36 rounded-card" />
            <SkeletonBlock className="h-48 rounded-card" />
          </div>
          <SkeletonBlock className="h-96 flex-[1_1_340px] rounded-card" />
        </div>
      </main>
    </>
  );
}
