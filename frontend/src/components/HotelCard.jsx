import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";
import WishlistButton from "./WishlistButton";
import { formatPrice } from "../utils/format";

export default function HotelCard({ hotel }) {
  const id = hotel._id || hotel.id;
  const image = hotel.images?.[0] || hotel.image;

  return (
    <article className="card group overflow-hidden transition hover:-translate-y-1">
      <div className="relative h-44 overflow-hidden bg-brand-50">
        {image ? (
          <img
            src={image}
            alt={hotel.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-brand-700">No photo</div>
        )}
        <WishlistButton hotel={hotel} className="absolute right-3 top-3" />
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug">{hotel.name}</h3>
          <RatingStars rating={hotel.rating || 0} />
        </div>
        <p className="text-sm text-brand-700">
          {hotel.city}
          {hotel.address ? ` · ${hotel.address}` : ""}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(hotel.amenities || []).slice(0, 3).map((a) => (
            <span key={a} className="chip">
              {a}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm">
            <span className="text-lg font-bold">{formatPrice(hotel.price)}</span>
            <span className="text-brand-700"> / night</span>
          </p>
          <Link to={`/hotels/${id}`} className="btn-outline px-4 py-2">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
