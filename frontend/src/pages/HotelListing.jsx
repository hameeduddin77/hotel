import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import HotelFilters from "../components/HotelFilters";
import SkeletonCard from "../components/SkeletonCard";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getAllHotels, searchHotels } from "../api/hotelApi";
import { MOCK_HOTELS } from "../api/mockData";

const DEFAULT_FILTERS = {
  city: "",
  maxPrice: 40000,
  minRating: 0,
  amenities: [],
  sort: "recommended",
};

export default function HotelListing() {
  useDocumentTitle("Hotels");
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const debouncedKeyword = useDebounce(keyword, 500);
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    city: searchParams.get("city") || "",
  });
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const query = {
      keyword: debouncedKeyword || undefined,
      city: filters.city || undefined,
      maxPrice: filters.maxPrice,
      minRating: filters.minRating || undefined,
      checkIn: searchParams.get("checkIn") || undefined,
      checkOut: searchParams.get("checkOut") || undefined,
      guests: searchParams.get("guests") || undefined,
    };
    try {
      const useSearch = Boolean(debouncedKeyword || filters.city);
      const data = useSearch ? await searchHotels(query) : await getAllHotels(query);
      const list = data.hotels || data.data || data || [];
      setHotels(Array.isArray(list) ? list : []);
    } catch (err) {
      if (!err.status) setHotels(MOCK_HOTELS);
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedKeyword, filters.city, filters.maxPrice, filters.minRating, searchParams]);

  useEffect(() => {
    load();
  }, [load]);

  // Client-side refinement on top of API results
  const visibleHotels = useMemo(() => {
    let list = [...hotels];
    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      list = list.filter(
        (h) =>
          h.name?.toLowerCase().includes(q) ||
          h.city?.toLowerCase().includes(q) ||
          h.address?.toLowerCase().includes(q)
      );
    }
    if (filters.city) list = list.filter((h) => h.city === filters.city);
    list = list.filter((h) => Number(h.price || 0) <= Number(filters.maxPrice));
    if (filters.minRating) list = list.filter((h) => Number(h.rating || 0) >= Number(filters.minRating));
    if (filters.amenities.length)
      list = list.filter((h) => filters.amenities.every((a) => (h.amenities || []).includes(a)));

    if (filters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (filters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (filters.sort === "rating-desc") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [hotels, keyword, filters]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    if (patch.city !== undefined) {
      const next = new URLSearchParams(searchParams);
      patch.city ? next.set("city", patch.city) : next.delete("city");
      setSearchParams(next, { replace: true });
    }
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setKeyword("");
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <PageHeader title="Hotels in Pakistan" subtitle={`${visibleHotels.length} stays match your search`}>
        <div className="flex w-full gap-2 sm:w-auto">
          <input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search hotel, city or area"
            className="field sm:w-72"
            aria-label="Search hotels"
          />
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="btn-outline whitespace-nowrap lg:hidden"
          >
            Filters
          </button>
        </div>
      </PageHeader>

      <div className="container-page grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <div className={showFilters ? "block" : "hidden lg:block"}>
          <HotelFilters filters={filters} onChange={handleFilterChange} onReset={resetFilters} />
        </div>

        <div>
          <ErrorMessage message={error} onRetry={load} />
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : visibleHotels.length === 0 ? (
            <EmptyState
              title="No hotels found"
              description="Try widening your price range, clearing amenities or searching a different city."
              actionLabel="Reset filters"
              actionTo="/hotels"
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleHotels.map((hotel) => (
                <HotelCard key={hotel._id || hotel.id} hotel={hotel} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
