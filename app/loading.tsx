import { NavbarSkeleton, PropertyCardSkeleton, SkeletonBlock } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <>
      <NavbarSkeleton />
      <main className="mx-auto flex w-full max-w-300 flex-1 flex-col gap-6 px-6 pt-8 pb-18" aria-busy="true" aria-label="Loading">
        <SkeletonBlock className="h-11 w-2/3 max-w-120" />
        <SkeletonBlock className="h-5 w-1/3 max-w-60" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
          {Array.from({ length: 6 }, (_, i) => (
            <PropertyCardSkeleton key={i} />
          ))}
        </div>
      </main>
    </>
  );
}
