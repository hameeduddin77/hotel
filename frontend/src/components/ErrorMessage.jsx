export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="badge-error flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <span>{message}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-outline border-red-300 text-red-700 hover:bg-red-100">
          Try again
        </button>
      )}
    </div>
  );
}
