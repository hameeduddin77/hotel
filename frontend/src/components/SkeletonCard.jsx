export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="h-44 animate-pulse bg-brand-50" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-2/3 animate-pulse rounded bg-brand-50" />
        <div className="h-3 w-1/3 animate-pulse rounded bg-brand-50" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-brand-50" />
      </div>
    </div>
  );
}
