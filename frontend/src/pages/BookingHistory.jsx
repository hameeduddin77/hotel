import { useCallback, useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { cancelBooking, getBookingHistory } from "../api/bookingApi";
import { formatDate, formatPrice } from "../utils/format";

const TABS = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function BookingHistory() {
  useDocumentTitle("Booking history");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getBookingHistory();
      const list = data.bookings || data.data || data || [];
      setBookings(Array.isArray(list) ? list : []);
    } catch (err) {
      if (!err.status) setBookings([]);
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    if (tab === "all") return bookings;
    return bookings.filter((booking) => {
      const status = (booking.status || "").toLowerCase();
      if (tab === "cancelled") return status === "cancelled";
      if (tab === "completed") return status === "completed" || new Date(booking.checkOut) < new Date();
      return status !== "cancelled" && new Date(booking.checkIn) >= new Date();
    });
  }, [bookings, tab]);

  const handleCancel = async (id) => {
    setBusyId(id);
    try {
      await cancelBooking(id);
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b)));
    } catch (err) {
      if (!err.status) setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b)));
      else setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <PageHeader title="Booking history" subtitle="Every stay you have booked with StayPK." />

      <div className="container-page py-8">
        <div className="flex flex-wrap gap-2">
          {TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setTab(item.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === item.value ? "bg-brand-600 text-white" : "bg-white text-brand-700 hover:bg-brand-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <ErrorMessage message={error} onRetry={load} />
          {loading ? (
            <Loader label="Loading bookings…" />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No bookings here yet"
              description="When you book a hotel, the reservation will show up in this list with its status."
              actionLabel="Find a hotel"
              actionTo="/hotels"
            />
          ) : (
            <div className="space-y-4">
              {filtered.map((booking) => {
                const status = (booking.status || "confirmed").toLowerCase();
                return (
                  <article key={booking._id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                    {booking.hotel?.images?.[0] && (
                      <img
                        src={booking.hotel.images[0]}
                        alt={booking.hotel.name}
                        className="h-24 w-full rounded-xl object-cover sm:w-36"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold">
                          {booking.hotel?.name || booking.hotelName || "Hotel"}
                        </h2>
                        <span
                          className={`chip ${
                            status === "cancelled"
                              ? "bg-red-50 text-red-700"
                              : status === "completed"
                              ? "bg-brand-100 text-brand-800"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-brand-700">
                        {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)} · {booking.guests || 1} guests ·{" "}
                        {booking.rooms || 1} room(s)
                      </p>
                      <p className="text-xs text-brand-700">Booking ID: {booking._id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{formatPrice(booking.totalPrice || booking.total)}</p>
                      {status !== "cancelled" && new Date(booking.checkIn) > new Date() && (
                        <button
                          type="button"
                          onClick={() => handleCancel(booking._id)}
                          disabled={busyId === booking._id}
                          className="mt-2 text-sm font-semibold text-red-600 hover:underline disabled:opacity-60"
                        >
                          {busyId === booking._id ? "Cancelling…" : "Cancel booking"}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
