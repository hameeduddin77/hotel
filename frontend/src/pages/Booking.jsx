import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getSingleHotel } from "../api/hotelApi";
import { createBooking } from "../api/bookingApi";
import { MOCK_HOTELS } from "../api/mockData";
import { useAuth } from "../context/AuthContext";
import { formatPrice, nightsBetween, todayISO } from "../utils/format";
import { validateBooking } from "../utils/validation";

export default function Booking() {
  useDocumentTitle("Complete your booking");
  const { hotelId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [hotel, setHotel] = useState(null);
  const [loadingHotel, setLoadingHotel] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: Number(searchParams.get("guests")) || 2,
    rooms: 1,
    specialRequests: "",
  });

  const loadHotel = useCallback(async () => {
    setLoadingHotel(true);
    try {
      const data = await getSingleHotel(hotelId);
      setHotel(data.hotel || data.data || data);
    } catch (err) {
      if (!err.status) setHotel(MOCK_HOTELS.find((h) => h._id === hotelId) || MOCK_HOTELS[0]);
      else setFormError(err.message);
    } finally {
      setLoadingHotel(false);
    }
  }, [hotelId]);

  useEffect(() => {
    loadHotel();
  }, [loadHotel]);

  const onChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const nights = nightsBetween(values.checkIn, values.checkOut);
  const summary = useMemo(() => {
    const base = (hotel?.price || 0) * nights * Number(values.rooms || 1);
    const taxes = Math.round(base * 0.08);
    return { base, taxes, total: base + taxes };
  }, [hotel, nights, values.rooms]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccess("");
    const nextErrors = validateBooking(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await createBooking({
        hotelId,
        checkIn: values.checkIn,
        checkOut: values.checkOut,
        guests: Number(values.guests),
        rooms: Number(values.rooms),
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        specialRequests: values.specialRequests,
        totalPrice: summary.total,
      });
      setSuccess("Booking confirmed! Redirecting to your booking history…");
      setTimeout(() => navigate("/bookings", { replace: true }), 1200);
    } catch (err) {
      if (!err.status) {
        setSuccess("Booking saved locally (demo mode). Connect the API to confirm for real.");
        setTimeout(() => navigate("/bookings", { replace: true }), 1400);
      } else {
        setFormError(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingHotel) return <Loader label="Loading booking form…" />;

  return (
    <>
      <PageHeader title="Complete your booking" subtitle={hotel ? `${hotel.name} · ${hotel.city}` : ""} />

      <div className="container-page grid gap-6 py-8 lg:grid-cols-[1.5fr_1fr]">
        <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6">
          <ErrorMessage message={formError} />
          {success && (
            <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-800">
              {success}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="fullName">Guest name</label>
              <input id="fullName" name="fullName" value={values.fullName} onChange={onChange} className="field" />
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={values.email} onChange={onChange} className="field" />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" value={values.phone} onChange={onChange} className="field" />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>
            <div>
              <label className="label" htmlFor="checkIn">Check-in</label>
              <input id="checkIn" name="checkIn" type="date" min={todayISO()} value={values.checkIn} onChange={onChange} className="field" />
              {errors.checkIn && <p className="mt-1 text-xs text-red-600">{errors.checkIn}</p>}
            </div>
            <div>
              <label className="label" htmlFor="checkOut">Check-out</label>
              <input id="checkOut" name="checkOut" type="date" min={values.checkIn || todayISO()} value={values.checkOut} onChange={onChange} className="field" />
              {errors.checkOut && <p className="mt-1 text-xs text-red-600">{errors.checkOut}</p>}
            </div>
            <div>
              <label className="label" htmlFor="guests">Guests</label>
              <input id="guests" name="guests" type="number" min="1" max="12" value={values.guests} onChange={onChange} className="field" />
              {errors.guests && <p className="mt-1 text-xs text-red-600">{errors.guests}</p>}
            </div>
            <div>
              <label className="label" htmlFor="rooms">Rooms</label>
              <input id="rooms" name="rooms" type="number" min="1" max="6" value={values.rooms} onChange={onChange} className="field" />
              {errors.rooms && <p className="mt-1 text-xs text-red-600">{errors.rooms}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="specialRequests">Special requests (optional)</label>
              <textarea id="specialRequests" name="specialRequests" rows="3" maxLength="500" value={values.specialRequests} onChange={onChange} className="field resize-none" placeholder="Early check-in, extra bed, dietary needs…" />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Confirming booking…" : "Confirm booking"}
          </button>
        </form>

        <aside className="card h-fit space-y-3 p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Price summary</h2>
          <div className="flex justify-between text-sm">
            <span className="text-brand-700">{formatPrice(hotel?.price)} × {nights || 0} night(s) × {values.rooms} room(s)</span>
            <span className="font-semibold">{formatPrice(summary.base)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-700">Taxes & fees (8%)</span>
            <span className="font-semibold">{formatPrice(summary.taxes)}</span>
          </div>
          <div className="flex justify-between border-t border-brand-100 pt-3 text-base">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-bold">{formatPrice(summary.total)}</span>
          </div>
          <p className="text-xs text-brand-700">Free cancellation up to 48 hours before check-in.</p>
        </aside>
      </div>
    </>
  );
}
