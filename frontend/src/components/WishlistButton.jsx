import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistButton({ hotel, className = "" }) {
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggle } = useWishlist();
  const navigate = useNavigate();
  const hotelId = hotel?._id || hotel?.id;
  const active = isWishlisted(hotelId);

  const onClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/hotels/${hotelId}` } });
      return;
    }
    toggle(hotel);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={active}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/95 text-lg shadow transition hover:scale-105 ${
        active ? "text-rose-600" : "text-brand-700"
      } ${className}`}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
