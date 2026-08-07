import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import RatingStars from "../components/RatingStars";
import WishlistButton from "../components/WishlistButton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getSingleHotel } from "../api/hotelApi";
import { MOCK_HOTELS } from "../api/mockData";
import { formatPrice } from "../utils/format";

export default function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useDocumentTitle(hotel?.name || "Hotel details");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getSingleHotel(id);
      setHotel(data.hotel || data.data || data);
    } catch (err) {
      if (!err.status) setHotel(MOCK_HOTELS.find((h) => h._id === id) || MOCK_HOTELS[0]);
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <Loader label="Loading hotel…" />;
  if (error)
    return (
      <div className="container-page py-10">
        <ErrorMessage message={error} onRetry={load} />
      </div>
    );
  if (!hotel) return null;

  const images = hotel.images?.length ? hotel.images : [hotel.image].filter(Boolean);

  return (
    <div className="container-page py-8">
      <Link to="/hotels" className="text-sm font-semibold text-brand-600 hover:underline">
        ← Back to hotels
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{hotel.name}</h1>
          <p className="mt-1 text-sm text-brand-700">
            {hotel.address || hotel.city} · {hotel.city}
          </p>
          <div className="mt-2">
            <RatingStars rating={hotel.rating || 0} reviews={hotel.reviews} />
          </div>
        </div>
        <WishlistButton hotel={hotel} className="h-11 w-11 border border-brand-100" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-2xl bg-brand-50">
            {images[activeImage] ? (
              <img src={images[activeImage]} alt={hotel.name} className="h-72 w-full object-cover sm:h-96" />
            ) : (
              <div className="grid h-72 place-items-center text-sm text-brand-700">No photos available</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 ${
                    index === activeImage ? "border-brand-600" : "border-transparent"
                  }`}
                >
                  <img src={src} alt={`${hotel.name} photo ${index + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <section className="card mt-6 p-6">
            <h2 className="text-xl font-semibold">About this stay</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-700">
              {hotel.description || "No description provided for this property yet."}
            </p>

            <h3 className="mt-6 text-lg font-semibold">Amenities</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(hotel.amenities || []).length ? (
                hotel.amenities.map((a) => (
                  <span key={a} className="chip">
                    {a}
                  </span>
                ))
              ) : (
                <p className="text-sm text-brand-700">Amenity list coming soon.</p>
              )}
            </div>
          </section>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <p className="text-sm text-brand-700">Starting from</p>
          <p className="text-3xl font-bold">
            {formatPrice(hotel.price)} <span className="text-base font-medium text-brand-700">/ night</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-brand-700">
            <li>✓ Free cancellation up to 48 hours</li>
            <li>✓ Instant booking confirmation</li>
            <li>✓ Taxes calculated at checkout</li>
          </ul>
          <Link to={`/booking/${hotel._id || hotel.id}`} className="btn-primary mt-6 w-full">
            Book this hotel
          </Link>
        </aside>
      </div>
    </div>
  );
}
