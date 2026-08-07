export default function RatingStars({ rating = 0, reviews }) {
  const rounded = Math.round(rating);
  return (
    <span className="flex items-center gap-1.5 text-sm">
      <span aria-hidden="true" className="text-amber-500">
        {"★".repeat(rounded)}
        <span className="text-brand-100">{"★".repeat(Math.max(0, 5 - rounded))}</span>
      </span>
      <span className="font-semibold">{Number(rating).toFixed(1)}</span>
      {reviews != null && <span className="text-brand-700">({reviews})</span>}
    </span>
  );
}
