import { AMENITIES, CITIES, SORT_OPTIONS } from "../utils/constants";

export default function HotelFilters({ filters, onChange, onReset }) {
  const toggleAmenity = (amenity) => {
    const next = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onChange({ amenities: next });
  };

  return (
    <aside className="card h-fit space-y-6 p-5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button type="button" onClick={onReset} className="text-sm font-semibold text-brand-600 hover:underline">
          Reset
        </button>
      </div>

      <div>
        <label className="label" htmlFor="filter-city">
          City
        </label>
        <select
          id="filter-city"
          className="field"
          value={filters.city}
          onChange={(e) => onChange({ city: e.target.value })}
        >
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="filter-price">
          Max price per night: {Number(filters.maxPrice).toLocaleString()} PKR
        </label>
        <input
          id="filter-price"
          type="range"
          min="3000"
          max="40000"
          step="500"
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          className="w-full accent-brand-600"
        />
      </div>

      <div>
        <label className="label" htmlFor="filter-rating">
          Minimum rating
        </label>
        <select
          id="filter-rating"
          className="field"
          value={filters.minRating}
          onChange={(e) => onChange({ minRating: Number(e.target.value) })}
        >
          <option value="0">Any rating</option>
          <option value="3">3.0+</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
        </select>
      </div>

      <fieldset>
        <legend className="label">Amenities</legend>
        <div className="space-y-2">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-4 w-4 rounded border-brand-200 accent-brand-600"
              />
              {amenity}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="label" htmlFor="filter-sort">
          Sort by
        </label>
        <select
          id="filter-sort"
          className="field"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
