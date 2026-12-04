// Grey placeholder blocks shown by loading.tsx files while data loads.
export const SkeletonBlock = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-xl bg-line/70 ${className}`} />
);

export const PropertyCardSkeleton = () => (
  <div className="flex flex-col overflow-hidden rounded-card bg-white">
    <SkeletonBlock className="h-52.5 rounded-none" />
    <div className="flex flex-col gap-3 p-5">
      <SkeletonBlock className="h-7 w-1/2" />
      <SkeletonBlock className="h-5 w-4/5" />
      <SkeletonBlock className="h-4 w-1/3" />
      <div className="flex gap-2 pt-1">
        <SkeletonBlock className="h-7 w-16 rounded-full" />
        <SkeletonBlock className="h-7 w-16 rounded-full" />
        <SkeletonBlock className="h-7 w-20 rounded-full" />
      </div>
    </div>
  </div>
);

// Navbar-height bar so the page doesn't jump when the real navbar arrives.
export const NavbarSkeleton = () => <div className="h-18 bg-forest" />;
