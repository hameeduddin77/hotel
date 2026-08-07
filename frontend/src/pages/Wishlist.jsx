import PageHeader from "../components/PageHeader";
import HotelCard from "../components/HotelCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  useDocumentTitle("Wishlist");
  const { items, loading, error, refresh } = useWishlist();
  const hotels = items.map((item) => item.hotel || item);

  return (
    <>
      <PageHeader title="Your wishlist" subtitle={`${hotels.length} saved stay(s)`} />
      <div className="container-page py-8">
        <ErrorMessage message={error} onRetry={refresh} />
        {loading ? (
          <Loader label="Loading wishlist…" />
        ) : hotels.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            description="Tap the heart on any hotel to keep it here for later."
            actionLabel="Explore hotels"
            actionTo="/hotels"
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <HotelCard key={hotel._id || hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
