export function CarCardSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-border">
      <div className="aspect-[4/3] skeleton"></div>
      <div className="p-4 space-y-3">
        <div className="h-3 w-24 skeleton"></div>
        <div className="h-4 w-full skeleton"></div>
        <div className="h-4 w-3/4 skeleton"></div>
        <div className="h-6 w-20 skeleton"></div>
        <div className="h-9 w-full skeleton"></div>
      </div>
    </div>
  );
}

export function CarGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => <CarCardSkeleton key={i} />)}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="h-4 w-96 skeleton"></div>
      <div className="h-8 w-2/3 skeleton"></div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 aspect-[4/3] skeleton"></div>
        <div className="space-y-3">
          <div className="aspect-video skeleton"></div>
          <div className="h-40 skeleton"></div>
        </div>
      </div>
    </div>
  );
}
