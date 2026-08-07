export default function Loader({ label = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      <p className="text-sm text-brand-700">{label}</p>
    </div>
  );
}
