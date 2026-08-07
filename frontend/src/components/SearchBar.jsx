import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CITIES } from "../utils/constants";
import { todayISO } from "../utils/format";

export default function SearchBar({ compact = false, initial = {} }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    city: initial.city || "",
    checkIn: initial.checkIn || "",
    checkOut: initial.checkOut || "",
    guests: initial.guests || 2,
  });

  const onChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(values).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`grid gap-3 rounded-2xl bg-white p-4 shadow-card sm:grid-cols-2 ${
        compact ? "lg:grid-cols-5" : "lg:grid-cols-5"
      }`}
    >
      <div className="sm:col-span-2 lg:col-span-1">
        <label className="label" htmlFor="city">
          Destination
        </label>
        <input
          id="city"
          name="city"
          list="staypk-cities"
          value={values.city}
          onChange={onChange}
          placeholder="Where to?"
          className="field"
        />
        <datalist id="staypk-cities">
          {CITIES.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>

      <div>
        <label className="label" htmlFor="checkIn">
          Check-in
        </label>
        <input
          id="checkIn"
          type="date"
          name="checkIn"
          min={todayISO()}
          value={values.checkIn}
          onChange={onChange}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="checkOut">
          Check-out
        </label>
        <input
          id="checkOut"
          type="date"
          name="checkOut"
          min={values.checkIn || todayISO()}
          value={values.checkOut}
          onChange={onChange}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="guests">
          Guests
        </label>
        <input
          id="guests"
          type="number"
          name="guests"
          min="1"
          max="12"
          value={values.guests}
          onChange={onChange}
          className="field"
        />
      </div>

      <div className="flex items-end">
        <button type="submit" className="btn-primary w-full">
          Search hotels
        </button>
      </div>
    </form>
  );
}
