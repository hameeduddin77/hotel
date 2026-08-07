import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";
import ErrorMessage from "../components/ErrorMessage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getAllHotels } from "../api/hotelApi";
import { MOCK_HOTELS } from "../api/mockData";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  useDocumentTitle("Home");
  const { user, isAuthenticated } = useAuth();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllHotels({ limit: 6 });
      const list = data.hotels || data.data || data || [];
      setHotels(Array.isArray(list) ? list.slice(0, 6) : []);
    } catch (err) {
      if (!err.status) setHotels(MOCK_HOTELS.slice(0, 6));
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-bold">
        {isAuthenticated ? `Welcome back, ${user?.name?.split(" ")[0] || "traveller"}!` : "Where are you going?"}
      </h1>
      <p className="mt-2 text-sm text-brand-700">
        Search verified hotels, compare nightly rates and book instantly.
      </p>

      <div className="mt-6">
        <SearchBar compact />
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured stays</h2>
          <Link to="/hotels" className="text-sm font-semibold text-brand-600 hover:underline">
            View all →
          </Link>
        </div>

        <ErrorMessage message={error} onRetry={load} />

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : hotels.map((hotel) => <HotelCard key={hotel._id || hotel.id} hotel={hotel} />)}
        </div>
      </section>
    </div>
  );
}
