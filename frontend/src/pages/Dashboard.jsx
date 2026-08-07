import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getBookingHistory } from "../api/bookingApi";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useNotifications } from "../context/NotificationContext";
import { formatDate, formatPrice } from "../utils/format";

export default function Dashboard() {
  useDocumentTitle("Dashboard");
  const { user } = useAuth();
  const { count } = useWishlist();
  const { unreadCount } = useNotifications();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getBookingHistory();
      const list = data.bookings || data.data || data || [];
      setBookings(Array.isArray(list) ? list : []);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const upcoming = bookings.filter((b) => new Date(b.checkIn) >= new Date());

  const stats = [
    { label: "Total bookings", value: bookings.length, to: "/bookings" },
    { label: "Upcoming trips", value: upcoming.length, to: "/bookings" },
    { label: "Saved hotels", value: count, to: "/wishlist" },
    { label: "Unread alerts", value: unreadCount, to: "/notifications" },
  ];

  return (
    <>
      <PageHeader title={`Hello, ${user?.name || "traveller"}`} subtitle={user?.email}>
        <Link to="/hotels" className="btn-primary">Find a hotel</Link>
      </PageHeader>

      <div className="container-page py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link key={stat.label} to={stat.to} className="card p-5 transition hover:-translate-y-1">
              <p className="text-sm text-brand-700">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold">{stat.value}</p>
            </Link>
          ))}
        </div>

        <section className="mt-10">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold">Upcoming stays</h2>
            <Link to="/bookings" className="text-sm font-semibold text-brand-600 hover:underline">
              Full history →
            </Link>
          </div>

          {loading ? (
            <Loader label="Loading your trips…" />
          ) : upcoming.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="No upcoming trips"
                description="Once you book a stay it will appear here with dates and payment details."
                actionLabel="Browse hotels"
                actionTo="/hotels"
              />
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {upcoming.map((booking) => (
                <div key={booking._id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <p className="font-semibold">{booking.hotel?.name || booking.hotelName || "Hotel"}</p>
                    <p className="text-sm text-brand-700">
                      {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)} · {booking.guests} guests
                    </p>
                  </div>
                  <p className="font-bold">{formatPrice(booking.totalPrice || booking.total)}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
